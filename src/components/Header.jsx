import { useRef } from "react";
import { useDispatch } from "react-redux";
import { setLang } from "../store/dash/langSlice";
import { t } from "../store/i18n";

function Header({ onSearch }) {
  const inputRef = useRef();
  const dispatch = useDispatch();

  const handleLangChange = (e) => {
    const selectedLang = e.target.value;
    dispatch(setLang(selectedLang));
    dispatch(getData());
  };

  const handleEnter = (e) => {
    if (e.key === "Enter") {
      const city = inputRef.current.value.trim();
      if (city) {
        e.preventDefault();
        onSearch(city);
        inputRef.current.value = "";
      } else {
        alert("Please enter a valid city.");
      }
    }
  };

  const handleLocation = () => {
    navigator.geolocation.getCurrentPosition((i) => onSearch(null, i.coords));
  };

  return (
    <header className="border-bottom shadow-sm">
      <div className="container-fluid container-lg">
        <div className="row">
          <div className="col-12">
            <nav className="navbar bg-body-tertiary">
              <div className="container">
                <div className="row gx-1 w-100">
                  <div className="col-12 col-md-3 text-center text-md-start mb-2 mb-md-0">
                    <a className="navbar-brand">{t("weather_app")}</a>
                  </div>
                  <div className="col-12 col-md-9 d-flex align-items-center flex-column flex-sm-row justify-content-center justify-content-md-end">
                    <form className="me-1 mb-2 mb-sm-0">
                      <div className="input-group justify-content-center justify-content-md-start">
                        <button className="btn btn-outline-secondary" type="button" id="button-addon2">
                          <i className="bi bi-search"></i>
                        </button>
                        <input
                          type="text"
                          ref={inputRef}
                          onKeyPress={handleEnter}
                          className="form-control border-secondary shadow-none flex-grow-0"
                          style={{ width: "193px" }}
                          placeholder={t("enter_city")}
                          aria-label="Enter City"
                          aria-describedby="button-addon2"
                        />
                      </div>
                    </form>
                    <div className="d-flex align-items-center justify-content-center justify-content-md-end">
                      <button className="btn btn-outline-secondary me-1" title="Detect my location" onClick={handleLocation}>
                        <i className="bi bi-geo-alt"></i>
                        <span>{t("detect_location")}</span>
                      </button>
                      <button id="themeToggle" className="btn btn-outline-secondary me-1">
                        <i className="bi bi-moon-stars-fill"></i>
                      </button>
                      <select
                        onChange={handleLangChange}
                        className="form-select border-secondary shadow-none w-auto"
                        aria-label="Language"
                      >
                        <option value="en">eng</option>
                        <option value="bn">বাং</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
