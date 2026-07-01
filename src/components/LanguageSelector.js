import { useDispatch } from "react-redux";
import { changeLanguage } from "../features/language/languageSlice";

function LanguageSelector() {
  const dispatch = useDispatch();

  return (
    <select
      onChange={(e) =>
        dispatch(changeLanguage(e.target.value))
      }
    >
      <option value="en">English</option>
      <option value="hi">Hindi</option>
      <option value="mr">Marathi</option>
    </select>
  );
}

export default LanguageSelector;