class SystemClock {
  now() {
    return new Date();
  }
}

module.exports = new SystemClock();
