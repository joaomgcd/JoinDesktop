import { clipboard } from 'electron';

export class ClipboardChecker{
    constructor(pollingTime,callback){
        this.pollingTime = pollingTime;
        this.callback = callback;
        this.lastText = null;
        this.pendingWrites = 0;
    }
    /**
     * Keeps the poll from reading the clipboard while a write is still on its way,
     * so a text this app sets itself is never reported back as a change.
     */
    async pauseWhile(promise){
        this.pendingWrites++;
        try{
            return await promise;
        }finally{
            this.pendingWrites--;
        }
    }
    start(){
        if(this.interval) return;

        console.log("Start monitoring clipboard",this.pollingTime);
        // The clipboard API is asynchronous now, so the starting text is read here instead of in the constructor.
        const firstRead = this.get().then(text=>{
            if(this.lastText === null){
                this.lastText = text;
            }
        }).catch(error=>console.log("Couldn't read clipboard",error));
        let reading = false;
        this.interval = setInterval(async ()=>{
            if(!this.callback || reading || this.pendingWrites > 0) return;
            
            reading = true;
            let text = null;
            try{
                await firstRead;
                text = await this.get();
            }catch(error){
                console.log("Couldn't read clipboard",error);
                return;
            }finally{
                reading = false;
            }
            if(this.pendingWrites > 0 || text == this.lastText) return;
            if(this.lastText === null){
                // The starting text couldn't be read, so there is nothing to compare with yet.
                this.lastText = text;
                return;
            }

            // console.log("Clipboard changed to ",text);
            this.lastText = text;
            this.callback(text);
        },this.pollingTime);
    }
    stop(){
        if(!this.interval) return;

        console.log("Stop monitoring clipboard");
        clearInterval(this.interval);
        this.interval = null;
    }
    setClipboardText(text){
        if(!text) return;

        this.lastText = text;
        this.pauseWhile(clipboard.writeText(text)).catch(error=>console.log("Couldn't set clipboard",error));
        console.log("Set clipboard",text);
    }
    get(){
        return clipboard.readText();
    }
}
