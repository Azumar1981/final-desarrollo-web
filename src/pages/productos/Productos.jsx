import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getItems } from '../../api/api';
import ProductCard from '../../components/productCard/ProductCard';

const COLLECTION_NAME = 'productos';

const styles = {
    container: { fontFamily: 'sans-serif', padding: '2rem', maxWidth: '1200px', margin: '0 auto', height: '100vh' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' },
    title: { margin: 0, fontSize: '2.5rem', color: '#1f2937' },
    addButton: { textDecoration: 'none', padding: '0.8rem 1.5rem', background: '#27ae60', color: 'white', borderRadius: '4px', fontSize: '1rem', fontWeight: 'bold' },
    listContainer: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' },
    spinnerContainer: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '50vh',
    },
    spinner: {
        border: '6px solid #f3f3f3',
        borderTop: '6px solid #3498db',
        borderRadius: '50%',
        width: '60px',
        height: '60px',
        animation: 'spin 1s linear infinite',
    },
    emptyMessage: {
        textAlign: 'center',
        fontSize: '1.2rem',
        color: '#6b7280',
        marginTop: '2rem',
    },
};

export default function Productos() {
    // Estado para almacenar la lista de productos
    const [productos, setProductos] = useState([]);
    // Estado para controlar el estado de carga (loading)
    const [loading, setLoading] = useState(true);

    // Función asíncrona para obtener los productos de la base de datos
    const fetchProductos = async () => {
        try {
            // Llama a la función getItems de tu API
            const items = await getItems(COLLECTION_NAME);
            setProductos(items);
        } catch (error) {
            console.error("Error al obtener los productos: ", error);
            // En caso de error, la lista de productos estará vacía
        } finally {
            // Se ejecuta siempre, independientemente de si hubo un error o no
            setLoading(false);
        }
    };

    // useEffect para llamar a fetchProductos cuando el componente se monta
    useEffect(() => {
        fetchProductos();
    }, []); // El array vacío asegura que se ejecute solo una vez

    return (
        <div style={styles.container}>
            {/* Agrega estilos de animación para el spinner */}
            <style>{`
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}</style>
            
            <div style={styles.header}>
                <h1 style={styles.title}>Nuestros Productos</h1>
                {/* Enlace para agregar un nuevo producto */}
                <Link to="/productos/nuevo" style={styles.addButton}>+ Agregar Producto</Link>
            </div>

            {/* Renderizado condicional basado en el estado de 'loading' */}
            {loading ? (
                // Muestra el spinner si está cargando
                <div style={styles.spinnerContainer}>
                    <div style={styles.spinner}></div>
                </div>
            ) : productos.length > 0 ? (
                // Muestra la lista de productos si hay al menos uno
                <div style={styles.listContainer}>
                    {productos.map((producto) => (
                        <ProductCard key={producto.id} producto={producto} />
                    ))}
                </div>
            ) : (
                // Muestra un mensaje si no hay productos
                <p style={styles.emptyMessage}>¡No hay productos para mostrar aún!</p>
            )}
        </div>
    );
}