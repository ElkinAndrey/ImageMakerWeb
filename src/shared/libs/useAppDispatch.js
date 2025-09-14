import { useDispatch } from "react-redux";

const useAppDispatch = () => {
  const dispatch = useDispatch();
  return (arg) => dispatch(arg);
};

export default useAppDispatch;
