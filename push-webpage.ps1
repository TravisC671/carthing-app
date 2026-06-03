adb shell mount -o remount,rw /
adb shell rm -rf /usr/share/qt-superbird-app/webapp
adb push webapp /usr/share/qt-superbird-app/webapp/
adb shell reboot