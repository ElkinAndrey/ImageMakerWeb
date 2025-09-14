const symbolHeight = 4; // В символе ⣿ 4 строки
const symbolWidth = 2; // В символе ⣿ 2 столбца

class ConvertImage {
  #src = null;
  #height = null;
  #width = null;
  #pixels = null;
  #isInverse = false;
  #contrast = 50;

  constructor(src) {
    this.#src = src;
  }

  /**
   * Инвертировать цвета изображения
   * @param {Boolean} value true или false
   */
  set isInverse(value) {
    this.#isInverse = value;
  }

  /**
   * Контрастность
   * @param {Number} value Целое число от 0 до 100
   */
  set contrast(value) {
    this.#contrast = value;
  }

  /**
   * Высота
   * @param {Number} value Целое число больше 0
   */
  set height(value) {
    this.#height = value;
  }

  /**
   * Ширина
   * @param {Number} value Целое число больше 0
   */
  set width(value) {
    this.#width = value;
  }

  async #setFile(src) {
    const response = await fetch(src);
    const blob = await response.blob();
    const imageBitmap = await createImageBitmap(blob);
    const originWidth = imageBitmap.width;
    const originHeight = imageBitmap.height;
    this.#width ??= originWidth;
    this.#height ??= originHeight;
    if (this.#width > 0 && this.#height > 0) {
      const canvas = new OffscreenCanvas(this.#width, this.#height);
      const ctx = canvas.getContext("2d");
      ctx.drawImage(imageBitmap, 0, 0, originWidth, originHeight, 0, 0, this.#width, this.#height);
      const imageData = ctx.getImageData(0, 0, this.#width, this.#height);
      this.#pixels = imageData.data;
    } else {
      this.#pixels = [];
    }
  }

  #getPixel(x, y) {
    if (x >= this.#width || x < 0 || y >= this.#height || y < 0) return [255, 255, 255, 255];
    const number = (this.#width * y + x) * 4;
    return [this.#pixels[number], this.#pixels[number + 1], this.#pixels[number + 2], this.#pixels[number + 3]];
  }

  #getPixelGray(x, y) {
    const pixel = this.#getPixel(x, y);
    if (pixel[3] < 255) return 255;
    return Math.round((pixel[0] + pixel[1] + pixel[2]) / 3);
  }

  /**
   * Получить серую строку пикселей
   * @param {*} rowNumber Номер строки
   * @returns Серая строка пикселей
   */
  #getGrayRow(rowNumber) {
    return new Uint8Array(this.#width).map((_, index) => this.#getPixelGray(index, rowNumber));
  }

  /**
   * Округление серого цвета до допустимых значений
   * @description Если число больше 255, то вернется 255, если меньше 0, то вернется 0
   * @param {Number} number Целое число
   * @returns Целое число от 0 до 255
   */
  #round(number) {
    if (number > 255) return 255;
    if (number < 0) return 0;
    return number;
  }

  /**
   * Список с символами от 0 до 255, где символы в порядке:
   * "⠀", "⠁", "⠈", "⠉", "⠂", "⠃", "⠊", "⠋", "⠐", "⠑", "⠘", "⠙", "⠒", "⠓", "⠚", "⠛" ...
   */
  static #charCodes = [...Array(256)].map((_, index) => {
    const number = [0, 3, 1, 4, 2, 5, 6, 7].reduce((acc, item) => {
      const value = (index % 2) * (1 << item);
      index >>= 1;
      return value + acc;
    }, 0);
    return String.fromCharCode(10240 + number);
  });

  /** Получить текст из данных */
  #getText() {
    let prev = this.#getGrayRow(0);
    let cour = this.#getGrayRow(1);

    let strings = []; // Готовые строки из пикселей
    let text = ""; // Текст

    for (let i = 0; i < Math.ceil(this.#height / symbolHeight) * symbolHeight; i++) {
      // Алгоритм преобразования картинки в однобитовую
      for (let y = 0; y < this.#width; y++) {
        const newPixel = prev[y] > 128 ? 255 : 0;
        const error = prev[y] - newPixel + ((this.#contrast - 50) / 100) * 512;
        prev[y] = newPixel;
        if (y > 0) cour[y - 1] = this.#round(cour[y - 1] + (error * 3) / 16);
        cour[y] = this.#round(cour[y] + (error * 5) / 16);
        if (y < this.#width - 1) cour[y + 1] = this.#round(cour[y + 1] + (error * 1) / 16);
      }

      // Запоминаем сформированную стоку
      strings.push(prev);

      // Если сформировано нужное количество готовых строк, то формируем строку текста
      if (strings.length === symbolHeight) {
        for (let row = 0; row < this.#width; row += symbolWidth) {
          let charNumber = 0;
          for (let col = 0; col < symbolHeight; col++) {
            if (col >= strings.length) continue;
            for (let point = 0; point < symbolWidth; point++) {
              if (point > this.#width) continue;
              const coef = strings[col][row + point] <= 100 ? (this.#isInverse ? 0 : 1) : this.#isInverse ? 1 : 0;
              charNumber += coef * (1 << (point + col * symbolWidth));
            }
          }
          text += ConvertImage.#charCodes[charNumber] ?? " ";
        }
        text += "\n";
        strings = [];
      }

      // Помещаем новую строку в старую, а старую заменяем на черно-белую
      [prev, cour] = [cour, this.#getGrayRow(i + 2)];
    }
    return text;
  }

  async getValue() {
    await this.#setFile(this.#src);
    return new Promise((resolve, reject) => {
      try {
        const str = this.#getText();
        resolve(str);
      } catch (error) {
        reject(error);
      }
    });
  }
}

export default ConvertImage;
