Page({
  data: {
    qian: {},
  },

  onLoad() {
    const qianList = require('../../data/qian.json');
    const randomIndex = Math.floor(Math.random() * qianList.length);
    this.setData({ qian: qianList[randomIndex] });
  },
});
