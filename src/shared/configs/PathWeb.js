class PathWeb {
  static get id() {
    return ":id";
  }

  static images = () => `/`;
  static image = (id) => `/${id}`;
}

export default PathWeb;
