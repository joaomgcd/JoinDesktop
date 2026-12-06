// The classic (non-module) scripts in v2/ are loaded with <script> tags on the
// page, where their classes become globals that the v2 modules rely on.
// This gives the main process the same globals, so the same v2 modules load here too.
import utilModule from '../v2/util.js';
import gcmBaseModule from '../v2/gcm/gcmbase.js';
import googleDriveModule from '../v2/google/drive/googledrive.js';

export const { Util } = utilModule;
export const { GCMBase, GCMMediaInfoBase, GCMNotificationBase } = gcmBaseModule;
export const { GoogleDrive } = googleDriveModule;

Object.assign(globalThis, { Util, GCMBase, GCMMediaInfoBase, GCMNotificationBase, GoogleDrive });
