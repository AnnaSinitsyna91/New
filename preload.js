const { contextBridge } = require('electron');
contextBridge.exposeInMainWorld('adApp', { platform: process.platform });
