import React from 'react';
import {Menu} from 'antd';
import {FileSearchOutlined, TeamOutlined, CarOutlined,LeftCircleOutlined,DownCircleOutlined,RightCircleOutlined} from '@ant-design/icons';
import {Link, useLocation} from 'react-router-dom';
import classes from "../../components/sidebar/Sidebar.module.scss";
import {useUserData} from "../../hooksState/UserContext.jsx";
const Sidebar = () => {
    const {userData} = useUserData();
    const {pathname} = useLocation();

    const items = [
        {
            key: '1',
            icon: <TeamOutlined/>,
            label: <Link to="/clients">Klijenti</Link>
        },
        {
            key: '2',
            icon: <CarOutlined/>,
            label: <Link to="/vehicles">Vozila</Link>
        },
        {
            key: '3',
            icon: <FileSearchOutlined/>,
            label: <Link to="/reservations">Rezervacije</Link>
        },
        {
            key: '4',
            icon: <CarOutlined/>,
            label: <Link to="/clients/reservations">Sve Rezervacije</Link>
        },
        {
            key: '5',
            icon: <LeftCircleOutlined/>,
            label: <Link to="/previous/reservations">Prethodne Rezervacije</Link>
        },
        {
            key: '6',
            icon: <DownCircleOutlined/>,
            label: <Link to="/current/reservations">Trenutne Rezervacije</Link>
        },
        {
            key: '7',
            icon: <RightCircleOutlined />,
            label: <Link to="/future/reservations">Buduce Rezervacije</Link>
        }
    ]
    const filteredItems = items.filter(item => {
        if (userData.role_id === 1) {
            return ['1', '2', '3'].includes(item.key);
        }
        if (userData.role_id === 2) {
            return ['4', '5', '6','7'].includes(item.key);
        }
        return false;
    });

    // Highlight the item that matches the current page (no item on the home page).
    const paths = {'1': '/clients', '2': '/vehicles', '3': '/reservations', '4': '/clients/reservations',
        '5': '/previous/reservations', '6': '/current/reservations', '7': '/future/reservations'};
    const selectedKeys = Object.keys(paths).filter(key => pathname === paths[key]);

    return (
        <Menu className={classes["menu"]} mode="inline" selectedKeys={selectedKeys} items={filteredItems} />
    );

}
export default Sidebar;
