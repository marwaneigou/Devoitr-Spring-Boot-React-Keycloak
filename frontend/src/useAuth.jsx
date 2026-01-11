import { useState, useEffect, useRef } from 'react';
import Keycloak from 'keycloak-js';

const client = new Keycloak({
    url: 'http://localhost:8180',
    realm: 'microservices-realm',
    clientId: 'frontend-client'
});

export const useAuth = () => {
    const isRun = useRef(false);
    const [token, setToken] = useState(null);
    const [isLogin, setLogin] = useState(false);
    const [roles, setRoles] = useState([]);

    useEffect(() => {
        if (isRun.current) return;
        isRun.current = true;

        client.init({ onLoad: 'login-required', checkLoginIframe: false }).then((res) => {
            setLogin(res);
            setToken(client.token);
            setRoles(client.realmAccess?.roles || []);
        });
    }, []);

    return { isLogin, token, roles, logout: client.logout };
};
