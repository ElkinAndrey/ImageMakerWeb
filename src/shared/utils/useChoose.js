import { useCallback, useState } from "react";

const useChoose = () => {
  const [item, setItem] = useState(null);

  const [isOpen, setIsOpen] = useState(false);

  const choose = useCallback(
    (value) => {
      setItem(value);
      setIsOpen(true);
    },
    [setIsOpen, setItem],
  );
  const close = useCallback(() => setIsOpen(false), [setIsOpen]);

  return [isOpen, close, item, choose];
};

export default useChoose;
