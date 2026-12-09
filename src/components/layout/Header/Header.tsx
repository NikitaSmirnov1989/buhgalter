import styles from "./Header.module.css";
import {NavLink} from "react-router";
import { Button, Image} from "../../ui";


export default function Header(){

    {/*Отдельная переменная стилей ссылок a*/}
    const a_styles = (isActive: boolean) => ` nav-link ${isActive ? "active" : ""}`;

    /* return  <header className={styles.header}>
                <div className="container">
                     <nav className="navbar navbar-expand-lg">
                                <button className="mb-3 navbar-toggler shadow-none" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                                    <span className="navbar-toggler-icon"></span>
                                </button>
                                <div className="collapse navbar-collapse" id="navbarNav">
                                    <ul className="navbar-nav nav-pills">
                                        <li className={li_styles}>
                                            <NavLink className={({ isActive}) => a_styles(isActive)} to="/">Главная</NavLink>
                                        </li>
                                        <li className={li_styles}>
                                            <NavLink className={({ isActive}) => a_styles(isActive)} to="/contacts">Обо мне</NavLink>
                                        </li>
                                        <li className={li_styles}>
                                            <NavLink className={({ isActive}) => a_styles(isActive)} to="/services">Стоимость услуг</NavLink>
                                        </li>
                                        <li className={li_styles}>
                                            <NavLink className={({ isActive}) => a_styles(isActive)} to="/important">Важное</NavLink>
                                        </li>
                                        <li className={li_styles}>
                                            <NavLink className={({ isActive}) => a_styles(isActive)} to="/advantages">Преимущества</NavLink>
                                        </li>
                                    </ul>
                                </div>
                            </nav>
                </div>
            </header> */
    return  <header className={`${styles.header} p-2`}>
                <div className="container">
                    <div className="d-md-flex justify-content-md-between">
                        {/*Burger*/}
                        <div className={`d-md-none ${styles.burger}`}>
                            <input type="checkbox" id="toggle"></input>
                            <label htmlFor="toggle" className={styles.icon}>
                                <span className={styles.line}></span>
                                <span className={styles.line}></span>
                            </label>
                        </div>
                        <div className="d-none d-md-flex justify-content-md-center align-items-md-center text-success lead fw-bolder">
                          Logo
                        </div>
                        <nav className={`${styles.header_nav} d-md-flex align-items-md-center mt-4 mt-md-0 me-md-auto ms-md-5`}>
                            <ul className="list-unstyled d-flex flex-column flex-md-row gap-3 mb-0">
                                {/* <li className="text-start">
                                    Домашняя страница
                                </li>
                                <li className="text-start">
                                    Кто я
                                </li>
                                <li className="text-start">
                                    Цены
                                </li>
                                <li className="text-start">
                                    Важное
                                </li> */}
                                 <li className="text-start">
                                    <NavLink className={({ isActive}) => a_styles(isActive)} to="/">Главная</NavLink>
                                </li>
                                <li className="text-start">
                                    <NavLink className={({ isActive}) => a_styles(isActive)} to="/contacts">Обо мне</NavLink>
                                </li>
                                <li className="text-start">
                                    <NavLink className={({ isActive}) => a_styles(isActive)} to="/services">Стоимость услуг</NavLink>
                                </li>
                                <li className="text-start">
                                    <NavLink className={({ isActive}) => a_styles(isActive)} to="/important">Важное</NavLink>
                                </li>
                                <li className="text-start">
                                    <NavLink className={({ isActive}) => a_styles(isActive)} to="/advantages">Преимущества</NavLink>
                                </li>
                            </ul>
                        </nav>
                        <Button
                            type="button"
                            className="btn btn-success d-none d-md-block rounded-6"
                            disabled={false}
                            onClick={() => console.log(1)}
                            >
                            Связаться
                        </Button>
                    </div>
                </div>
            </header>
}