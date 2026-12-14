import React from 'react';
import {useUserData} from "../../hooksState/UserContext.jsx";
import DropdownMenu from "../../components/menu/dropdownMenu/DropdownMenu.jsx";
import ClientForm from "../../pages/clients/clientForm/ClientForm.jsx";
import VehicleForm from "../../pages/vehicles/vehicleForm/VehicleForm.jsx";
import {useNavigate} from "react-router-dom";
import {useModal} from "../../hooksState/ModalContext.jsx";
import logo from "../../assets/images/logo.png"
import classes from "./Header.module.scss";


const Header = () => {
    const {userData, logout} = useUserData();
    const {open, close} = useModal();
    const navigate = useNavigate();

    const openClientForm = () => {
        open("Dodaj klijenta", <ClientForm close={closeClientForm}/>);
    };

    const openVehicleForm = () => {
        open("Dodaj vozilo", <VehicleForm close={closeVehicleForm}/>);
    };

    const closeClientForm = () => {
        close();
        navigate("/clients");
    }

    const closeVehicleForm = () => {
        close();
        navigate("/vehicles");
    }

    // A plain flex bar instead of antd <Menu>: nesting the dropdown inside a
    // horizontal Menu made the menu re-measure on hover, which caused flicker.
    return (
        <header className={classes["header"]}>
            <img className={classes["logo"]} src={logo} alt="logo"/>
            <DropdownMenu
                userData={userData}
                openClientForm={openClientForm}
                openVehicleForm={openVehicleForm}
                logout={logout}
            />
        </header>
    );
};


export default Header;
