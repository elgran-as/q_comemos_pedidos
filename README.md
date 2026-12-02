# Q' Comemos

Q' Comemos es una aplicación web de carta digital para que los clientes puedan
explorar productos, armar un carrito y consultar su información de cuenta. Incluye
un panel privado para administrar el catálogo del local.

## Experiencia del cliente

- Explorar el catálogo organizado por categorías.
- Buscar productos y recorrer los resultados paginados.
- Consultar información, precios e imágenes de los productos.
- Agregar productos al carrito, modificar cantidades y revisar el subtotal y el
  costo de envío.
- Crear una cuenta o iniciar sesión para gestionar datos de perfil, teléfono y
  direcciones de entrega.
- Usar la aplicación desde dispositivos móviles o computadoras, con una interfaz
  adaptable a distintos tamaños de pantalla.

## Administración del catálogo

El panel privado permite a las cuentas autorizadas crear, editar y eliminar
productos. También permite importar el catálogo inicial de productos para
comenzar a administrar la carta.

## Alcance

La aplicación cubre la exploración de la carta y la preparación del carrito. La
confirmación del pedido es demostrativa: no envía pedidos al local ni procesa
pagos.

## Ejecución local

Se requiere Node.js 20.19 o superior y npm. Desde la carpeta del proyecto:

```sh
npm install
npm run dev
```

Abrí la URL local que muestra Vite en la terminal, normalmente
`http://localhost:5173/`.

## Verificaciones

```sh
npm run lint
npm run build
npm run test:compat
```

Las pruebas de compatibilidad se ejecutan en Chromium, Firefox y WebKit. Para
instalar sus navegadores la primera vez, ejecutá `npx playwright install`.
