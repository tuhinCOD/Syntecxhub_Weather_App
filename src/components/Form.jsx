import { t } from "../store/i18n";

function Form() {
  return (
    <>
    <form>
        <div className="mb-3">
            <select defaultValue="selected" className="form-select shadow-none" aria-label="Default select example">
            <option value="selected" selected>{t("select")}...</option>
            <option value="1">{t("one")}</option>
            <option value="2">{t("two")}</option>
            <option value="3">{t("three")}</option>
            </select>
        </div>
        <div className="mb-3">
            <div className="form-floating">
            <textarea className="form-control shadow-none" placeholder="Leave a comment here"
                id="floatingTextarea"></textarea>
            <label htmlFor="floatingTextarea">{t("comments")}</label>
            </div>
        </div>
        <button type="submit" className="btn btn-sm btn-outline-secondary">{t("submit")}</button>
    </form>
    </>
  )
}

export default Form;