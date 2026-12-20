const WEEKDAYS_IT = ['LUN', 'MAR', 'MER', 'GIO', 'VEN', 'SAB', 'DOM'];
const MONTHS_IT = ['GEN', 'FEB', 'MAR', 'APR', 'MAG', 'GIU', 'LUG', 'AGO', 'SET', 'OTT', 'NOV', 'DIC'];
const pad2 = (n) => (n < 10 ? '0' + n : '' + n);

WatchFace({
  _timer: null,
  onInit() { console.log('Active2 WatchFace: Nuovo Quadrante'); },
  build() {
    hmUI.createWidget(hmUI.widget.IMG, { x: 0, y: 0, w: 466, h: 466, src: 'dial_bg_466.png', show_level: hmUI.show_level.ONLY_NORMAL });
    hmUI.createWidget(hmUI.widget.IMG, { x: 0, y: 0, w: 466, h: 466, src: 'dial_aod_466.png', show_level: hmUI.show_level.ONLY_AOD });
    const hhText = hmUI.createWidget(hmUI.widget.TEXT, { x: 11, y: 111, w: 206, h: 132, text_size: 98, color: 0xf8fafc, align_h: hmUI.align.CENTER_H, align_v: hmUI.align.CENTER_V, text: '00', show_level: hmUI.show_level.ONLY_NORMAL });
    const mmText = hmUI.createWidget(hmUI.widget.TEXT, { x: 171, y: 111, w: 206, h: 132, text_size: 98, color: 0x38bdf8, align_h: hmUI.align.CENTER_H, align_v: hmUI.align.CENTER_V, text: '00', show_level: hmUI.show_level.ONLY_NORMAL });
    const ssText = hmUI.createWidget(hmUI.widget.TEXT, { x: 335, y: 134, w: 169, h: 108, text_size: 77, color: 0x00ff66, align_h: hmUI.align.CENTER_H, align_v: hmUI.align.CENTER_V, text: '00', show_level: hmUI.show_level.ONLY_NORMAL });
    const dateWd = hmUI.createWidget(hmUI.widget.TEXT, { x: 132, y: 226, w: 180, h: 64, text_size: 40, color: 0xfacc15, align_h: hmUI.align.CENTER_H, align_v: hmUI.align.CENTER_V, text: 'LUN', show_level: hmUI.show_level.ONLY_NORMAL });
    const dateDay = hmUI.createWidget(hmUI.widget.TEXT, { x: 57, y: 283, w: 108, h: 69, text_size: 43, color: 0x38bdf8, align_h: hmUI.align.CENTER_H, align_v: hmUI.align.CENTER_V, text: '01', show_level: hmUI.show_level.ONLY_NORMAL });
    const dateMon = hmUI.createWidget(hmUI.widget.TEXT, { x: 161, y: 285, w: 152, h: 64, text_size: 40, color: 0xf8fafc, align_h: hmUI.align.CENTER_H, align_v: hmUI.align.CENTER_V, text: 'GEN', show_level: hmUI.show_level.ONLY_NORMAL });
    const dateYear = hmUI.createWidget(hmUI.widget.TEXT, { x: 299, y: 285, w: 144, h: 64, text_size: 40, color: 0xffffff, align_h: hmUI.align.CENTER_H, align_v: hmUI.align.CENTER_V, text: '2026', show_level: hmUI.show_level.ONLY_NORMAL });
    const timeSensor = hmSensor.createSensor(hmSensor.id.TIME);
    const safeSensor = (id) => { try { return hmSensor.createSensor(id); } catch (e) { return null; } };
    const batSensor = safeSensor(hmSensor.id.BATTERY);
    const hrSensor = safeSensor(hmSensor.id.HEART);
    const stepSensor = safeSensor(hmSensor.id.STEP);
    const calSensor = safeSensor(hmSensor.id.CALORIE);
    const stressSensor = safeSensor(hmSensor.id.STRESS);
    const distSensor = safeSensor(hmSensor.id.DISTANCE);

    const updateAll = () => {
      const h = timeSensor.hour;
      hhText.setProperty(hmUI.prop.TEXT, pad2(h));
      mmText.setProperty(hmUI.prop.TEXT, pad2(timeSensor.minute));
      ssText.setProperty(hmUI.prop.TEXT, pad2(timeSensor.second));
      dateWd.setProperty(hmUI.prop.TEXT, WEEKDAYS_IT[(timeSensor.week - 1 + 7) % 7] || 'LUN');
      dateDay.setProperty(hmUI.prop.TEXT, pad2(timeSensor.day));
      dateMon.setProperty(hmUI.prop.TEXT, MONTHS_IT[(timeSensor.month - 1 + 12) % 12] || 'GEN');
      dateYear.setProperty(hmUI.prop.TEXT, '' + timeSensor.year);
    };

    updateAll();
    if (typeof timer !== 'undefined' && timer.createTimer) {
      this._timer = timer.createTimer(0, 1000, updateAll, {});
    }
  },
  onDestroy() {
    if (this._timer && typeof timer !== 'undefined' && timer.stopTimer) {
      timer.stopTimer(this._timer);
    }
  }
});
