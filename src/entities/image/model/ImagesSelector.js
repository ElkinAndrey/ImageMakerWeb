class ImagesSelector {
  static items = () => {
    return ({ images }) => images ?? [];
  };

  static item = (id) => {
    return ({ images }) => (images ?? []).find((item) => item.id === id);
  };
}

export default ImagesSelector;
