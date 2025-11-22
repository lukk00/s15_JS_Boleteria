import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = ({ user, onLogout }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        onLogout();
        navigate('/login');
    };

    return (
        <div className="main-container">
            <div className="d-flex justify-content-between align-items-center dashboard-header">
                <h2 className="text-primary">Facturación "Mi Bodegita"</h2>
                <button className="btn btn-outline-danger" onClick={handleLogout}>
                    Cerrar Sesión
                </button>
            </div>

            <h4>¡Hola, {user.nombres}!</h4>
            <p>Bienvenido al sistema de facturación. ¿Qué deseas hacer hoy?</p>

            <div className="d-grid gap-3 mt-4">
                <button
                    className="btn btn-success btn-lg"
                    onClick={() => navigate('/billing/boleta')}
                >
                    <i className="bi bi-receipt"></i> Generar Boleta
                </button>
                <button
                    className="btn btn-primary btn-lg"
                    onClick={() => navigate('/billing/factura')}
                >
                    <i className="bi bi-file-earmark-text"></i> Generar Factura
                </button>
            </div>

        </div>
    );
};

export default Dashboard;