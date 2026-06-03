
# how to push build, from [here](https://github.com/Evso1/Car-Thing-Homelab-Monitor)
```
#Connect carthing via USB
adb devices

#Mount filesystem as writable
adb shell mount -o remount,rw /

#Backup original (optional)
adb shell mv /usr/share/qt-superbird-app/webapp /usr/share/qt-superbird-app/webapp-backup

# Create directory
adb shell mkdir -p /usr/share/qt-superbird-app/webapp

# Push redirect file
adb push redirect.html /usr/share/qt-superbird-app/webapp/index.html

# Reboot
adb shell reboot
```

Remote debugging on localhost:2222 [here](https://discord.com/channels/1042954149786046604/1291136854267269212/1291151851366121543)
```
1. forward superbird port 2222 -> localhost:2222: `adb forward tcp:2222 tcp:2222`
2. open a chrome-based browser (only tested chromium) and go to `chrome://inspect/#devices`
3. (maybe needed?) next to "Discover network targets" click "Configure", and add `localhost:2222`
4. wait a bit, and now  under "Remote Target", click "inspect"
you should have a regular devtools window like the screenshot attached!
```