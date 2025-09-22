// =======================
// IMÁGENES POR CATEGORÍA
// =======================
const images = {
    1: ['imagenes/O.jpg'],
    2: ['imagenes/40.1.jpg','imagenes/40.2.jpg','imagenes/40.3.jpg'],
    3: ['imagenes/43.jpg','imagenes/44.jpg','imagenes/48.jpg','imagenes/41.jpg'],
    4: ['imagenes/42.jpg','imagenes/45.jpg']
};


const opciones = {
    1: [ // Sanduches y Barbacoa
        { nombre: "Choripán", desc: "Pan baguette con chorizo, acompañado de pico de gallo", precio: 3.00 },
        { nombre: "Choripán con Papas", desc: "Pan baguette con chorizo, pico de gallo y papas", precio: 3.75 },
        { nombre: "Choripán con queso y chimichurri", desc: "Pan baguette con chorizo, queso y chimichurri, pico de gallo", precio: 4.00 },
        { nombre: "Choripán con queso y chimichurri con Papas", desc: "Pan baguette con chorizo, queso y chimichurri, pico de gallo y papas", precio: 4.75 },
        { nombre: "Jamón y Queso", desc: "Pan baguette con jamón y queso", precio: 2.50 },
        { nombre: "Hamburguesa simple", desc: "Pan de hamburguesa, carne de res, queso cheddar, lechuga, tomate, cebolla, pepinillos, aderezo especial", precio: 4.50 },
        { nombre: "Hamburguesa doble", desc: "Pan de hamburguesa, doble carne de res, queso cheddar, lechuga, tomate, cebolla, pepinillos, aderezo especial", precio: 6.50 },
        { nombre: "Hamburguesa hawaiana", desc: "Pan de hamburguesa, carne de res, queso cheddar, piña, jamón, lechuga, tomate, cebolla, pepinillos, aderezo especial", precio: 5.25 },
        { nombre: "Hamburguesa con chorizo", desc: "Pan brioche, carne a la parrilla (140g), chorizo, tomate, lechuga, queso cheddar. Incluye papas fritas", precio: 6.50 },
        { nombre: "Costillas BBQ", desc: "Costillas de cerdo bañadas en salsa BBQ, acompañadas de papas fritas y ensalada", precio: 8.50 },
        { nombre: "Alitas BBQ", desc: "Alitas de pollo bañadas en salsa BBQ, acompañadas de papas fritas y ensalada", precio: 6.00 },
        { nombre: "Papas fritas", desc: "", precio: 2.00 },
        { nombre: "Chorizos", desc: "", precio: 2.00 },
        { nombre: "Guacamole", desc: "", precio: 1.50 },
        { nombre: "Queso cheddar", desc: "", precio: 1.75 }
    ],
    2: [ // Paletas y Mascopaletas

    // Paletas de Agua
    { nombre: "Paleta de Agua Grande", desc: "Fruta natural", sabores: ["Mora", "Maracuyá", "Guanábana", "Tamarindo", "Naranjilla", "Guanamora", "Bear-Limón"], precio: 1.25 },
    { nombre: "Paleta de Agua Pequeña", desc: "Fruta natural", sabores: ["Mora", "Maracuyá", "Guanábana", "Tamarindo", "Naranjilla", "Guanamora", "Bear-Limón"], precio: 0.75 },
    { nombre: "Sunfo con Frutos del Bosque", desc: "Paleta de frutos del bosque", sabores: [], precio: 1.80 },
    { nombre: "Miche Mix Grande", desc: "Paleta de agua con maracuyá, sal y limón", sabores: [], precio: 1.25 },
    { nombre: "Miche Mix Pequeña", desc: "Paleta de agua con maracuyá, sal y limón", sabores: [], precio: 0.75 },
    { nombre: "Maracuyá y Mango con Sal", desc: "Paleta de agua con maracuyá y mango", sabores: [], precio: 1.90 },
    { nombre: "Chamoyada", desc: "Paleta de tamarindo con sal y limón, tajín y salsa chamoy", sabores: [], precio: 1.80 },

    // Paletas de Yogurt y Fruta Natural
    { nombre: "Paleta de Yogurt Grande", desc: "Sabores de yogurt y fruta", sabores: ["Frutos del Bosque", "Kiwi"], precio: 1.25 },
    { nombre: "Paleta de Yogurt Pequeña", desc: "Sabores de yogurt y fruta", sabores: ["Frutos del Bosque", "Kiwi"], precio: 0.75 },
    { nombre: "Chamoyada", desc: "Paleta de tamarindo con sal y limón, tajín y salsa chamoy", sabores: [], precio: 1.80 },
    { nombre: "Mango", desc: "Paleta de yogurt y fruta natural", sabores: [], precio: 1.25 },

    // Paletas Base de Licor
    { nombre: "Paleta de Licor Grande", desc: "Vodka, ron o whisky", sabores: ["Caipirinha de Fresa", "Mojito"], precio: 1.25 },
    { nombre: "Paleta de Licor Pequeña", desc: "Vodka, ron o whisky", sabores: ["Caipirinha de Fresa", "Mojito"], precio: 0.75 },
    { nombre: "Crema de Whisky Grande", desc: "Paleta de crema con whisky", sabores: [], precio: 1.25 },
    { nombre: "Crema de Whisky Pequeña", desc: "Paleta de crema con whisky", sabores: [], precio: 0.75 },

    // Paletas Cremadas
    { nombre: "Paleta Cremada Grande", desc: "Paleta con leche y crema", sabores: ["Coco", "Chocomenta", "Moca", "Pistacho", "Ron Pasas", "Nutella", "Oreo", "Chicle", "Ferrero", "Avellana"], precio: 1.25 },
    { nombre: "Paleta Cremada Pequeña", desc: "Paleta con leche y crema", sabores: ["Coco", "Chocomenta", "Moca", "Pistacho", "Ron Pasas", "Nutella", "Oreo", "Chicle", "Ferrero", "Avellana"], precio: 0.75 },

    // Paletas de Postre
    { nombre: "Paleta de Postre Grande", desc: "Base de crema y yogurt con fruta natural", sabores: ["Cheesecake de Mora", "Cheesecake de Maracuyá", "Cheesecake de Mortiño", "Cheesecake de Taxo", "Pie de Limón", "Mousse de Mandarina"], precio: 1.25 },
    { nombre: "Paleta de Postre Pequeña", desc: "Base de crema y yogurt con fruta natural", sabores: ["Cheesecake de Mora", "Cheesecake de Maracuyá", "Cheesecake de Mortiño", "Cheesecake de Taxo", "Pie de Limón", "Mousse de Mandarina"], precio: 0.75 },

    { nombre: "Mora Stevia", desc: "Paleta sin azúcar, ideal para diabéticos y bajas en calorías", sabores: ["Mora"], precio: 1.50 },
    { nombre: "Avellana Stevia", desc: "Paleta sin azúcar, ideal para diabéticos y bajas en calorías", sabores: ["Avellana"], precio: 1.75 },
    { nombre: "Piña y Mango Stevia", desc: "Paleta sin azúcar, ideal para diabéticos y bajas en calorías", sabores: [], precio: 1.50 },

    { nombre: "Paleta de Sal", desc: "Paleta + Chamoy + Toppings (Tajín y gomitas)", sabores: [], precio: 1.80 },

    { nombre: "Paleta Pequeña Mascotas", desc: "Paleta de hígado con vegetales y avena. No contienen lácteos ni azúcar", sabores: [], precio: 1.00 },
    { nombre: "Paleta Mediana Mascotas", desc: "Paleta de hígado con vegetales y avena. No contienen lácteos ni azúcar", sabores: [], precio: 1.50 },
    { nombre: "Paleta Grande Mascotas", desc: "Paleta de hígado con vegetales y avena. No contienen lácteos ni azúcar", sabores: [], precio: 1.75 },
    { nombre: "Galletas de Avena", desc: "Con Carne, Pollo o Cerdo (Snack)", sabores: [], precio: 0.75 },

    { nombre: "Paleta Beam", desc: "Paleta de Oreo, Nutella o Moccaccino, cubierta con chocolate semiamargo, leche caliente y marshmallow", sabores: ["Oreo", "Nutella", "Moccaccino"], precio: 3.50 },
    { nombre: "Paleta Café", desc: "Bebida caliente de café (Espresso) combinada con paleta de vainilla", sabores: [], precio: 2.75 },
    { nombre: "Bubble Tea", desc: "Bebida con té helado con pequeñas bolitas con textura gelatinosa rellenas de jugo de arándanos", sabores: [], precio: 2.75 }

    ], 
    3: [ 
    { nombre: "Golden Ale Miel", desc: "Cerveza refrescante de color dorado, con un sabor a miel y un final amablemente amargo. Alc 6,5°", precio: "3.75 (330ml) / 4.75 (500ml)" },
    { nombre: "Belgian Blonde", desc: "Cerveza ligera de cuerpo medio, con aroma cítrico y frutal. Alc 7,6°", precio: "3.75 (330ml) / 4.75 (500ml)" },
    { nombre: "IPA Mango", desc: "IPA decididamente amarga, con intensos olores de mango. Alc 7,0°", precio: "3.75 (330ml) / 4.75 (500ml)" },
    { nombre: "India Pale Ale", desc: "Cerveza clásica y rutil, altamente lupulada. Alc 7,3°", precio: "3.75 (330ml) / 4.75 (500ml)" },
    { nombre: "Irish Red", desc: "Cerveza acaramelada de color ámbar, con notas de frutos del bosque y vainilla. Alc 7,2°", precio: "3.75 (330ml) / 4.75 (500ml)" },
    { nombre: "Scottish Ale", desc: "Cerveza maltosa con notas de pan tostado, bizcocho y galletas, algo cremosa. Alc 5,5°", precio: "3.75 (330ml) / 4.75 (500ml)" },
    { nombre: "Stout", desc: "Cerveza negra con un ligero sabor tostado y notas a café o chocolate. Alc 6,5°", precio: "3.75 (330ml) / 4.75 (500ml)" },
    { nombre: "Stout de Chocolate", desc: "Stout con chocolate, envejecido en barricas de roble. Alc 6,5°", precio: 4.50},
    { nombre: "Stout Cold Brew & Coffee Blend", desc: "Deliciosa cerveza stout con café cold brew. Alc 5,3°", precio: 4.50 },
    { nombre: "Cotton Candy (Red Ale)", desc: "Cerveza dulce, con sabor a frutos rojos y vainilla. Alc 6,5°", precio: "3.75 (330ml) / 4.75 (500ml)" },
    { nombre: "Ginger Wee Heavy (Scotch Ale)", desc: "Cerveza con jengibre y cardamomo exótico. Alc 5,5°", precio: "3.75 (330ml) / 4.75 (500ml)" },
    { nombre: "Cacao Vainilla (Brown Ale)", desc: "Cerveza dulce, con notas de cacao y vainilla natural.", precio: "3.75 (330ml) / 4.75 (500ml)" },
    { nombre: "Mocaccino Stout (Scotch Ale)", desc: "Stout con avellana, tonos a café y chocolate.", precio: "3.75 (330ml) / 4.75 (500ml)" },
    { nombre: "Lagerneister (Craft Lager)", desc: "Cerveza clásica, refrescante y tradicional.", precio: "3.75 (330ml) / 4.75 (500ml)" },
    { nombre: "Toma tu Platanito (Rye Saison)", desc: "Cerveza frutal, elaborada con cebada, trigo y centeno. Alc 5,5°", precio: "3.75 (330ml) / 4.75 (500ml)" },
    { nombre: "Milkshake IPA", desc: "IPA frutal y cítrica con duraznos.", precio: "3.75 (330ml) / 4.75 (500ml)" },
    { nombre: "Bittermint (Pale Ale)", desc: "Pale Ale con hierbabuena y cítricos.", precio: "3.75 (330ml) / 4.75 (500ml)" },
    { nombre: "Honey Strong (Golden Strong)", desc: "Cerveza rubia con un toque dulce de miel de abeja. ABV: 10%", precio: 5.50 },
    { nombre: "IPA (India Pale Ale)", desc: "Cerveza con mucho carácter, intensa, amarga y con una descarga turbulenta de aroma y sabor. ABV: 6.8%", precio: "3.75 (330ml) / 4.75 (500ml)" },
    { nombre: "Fresas y Jamaica (Strong Scotch)", desc: "Cerveza de color rosado con sabor y aroma a jamaica y frutilla. ABV: 10%", precio:5.50  },
    { nombre: "Zen IPA (Session IPA - CBD)", desc: "Session IPA con CBD, de perfil fresco y tropical. ABV: 4,9%", precio: 5.50 },
    { nombre: "Love Bird (Strong Scotch)", desc: "Cerveza ale oscura, con notas acarameladas. ABV: 5%", precio: "3.75 (330ml) / 4.75 (500ml)" },
    { nombre: "La Irreverente (Barley Wine)", desc: "Cerveza estilo Barley Wine, añejada en barricas de roble francés por 12 meses.", precio: 9.50 },

    { nombre: "La Santita (Estilo Rubia)", desc: "Ligera y refrescante, ideal para los días soleados. ABV: 5% IBU: 38", precio: 4.75 },
    { nombre: "Sinners IPA (Estilo IPA)", desc: "Explosión de aromas cítricos y frutales. Una IPA accesible. ABV: 5% IBU: 38", precio: 4.75 },
    { nombre: "Coco Ginger IPA (Estilo IPA)", desc: "Amargor medio, notas de jengibre y coco. ABV: 7% IBU: 60", precio: 4.75 },
    { nombre: "Belgian Triple (Estilo Tripel)", desc: "Cerveza fuerte y compleja de carácter belga. ABV: 9% IBU: 35", precio: 4.75 },
    { nombre: "Cappuccino Sweet Stout (Estilo Negra)", desc: "Cerveza cremosa con café ecuatoriano de especialidad. ABV: 5% IBU: 30", precio: 4.75 },

    { nombre: "Pilsener", desc: "Cerveza comercial clásica.", precio: 2.00 },
    { nombre: "Club", desc: "Cerveza ecuatoriana tipo lager.", precio: 2.25 },
    { nombre: "Stella Artois", desc: "Cerveza belga tipo lager.", precio: 2.75 },
    { nombre: "Heineken", desc: "Cerveza holandesa premium.", precio: 3.00 },
    { nombre: "Heineken 0°", desc: "Cerveza sin alcohol.", precio: 3.00 },
    { nombre: "Corona", desc: "Cerveza mexicana tipo lager.", precio: 3.00 },
    { nombre: "Modelo", desc: "Cerveza mexicana clara.", precio: 3.25 },
    { nombre: "Modelo Negra", desc: "Cerveza mexicana oscura.", precio: 3.50 },

    { nombre: "Torre Pilsener 2.5L", desc: "Torre de cerveza Pilsener.", precio: 12.50 },
    { nombre: "Torre Club 2.5L", desc: "Torre de cerveza Club.", precio: 15.50 },
    { nombre: "Torre Artesanal 2.5L", desc: "Torre de cerveza artesanal.", precio: 22.50 },

    { nombre: "Pinta de Cerveza de Barril (470ml)", desc: "Cerveza artesanal servida de barril.", precio: 4.75 },
    { nombre: "½ Pinta de Cerveza de Barril (330ml)", desc: "Cerveza artesanal servida de barril.", precio: 3.75 },
    { nombre: "Sampler de Cerveza de Barril", desc: "4 copas de 100ml de diferentes cervezas de barril.", precio: 4.50 },

    { nombre: "Vino de mortiño Cóndor Machay", desc: "Botella de vino de mortiño.", precio: "Consultar" },
    { nombre: "Fernet", desc: "Incluye 2L de gaseosa negra y hielos.", precio: "Consultar" },
    { nombre: "Aguardiente", desc: "Incluye 2 porciones de 16 limones y sal.", precio: "Consultar" },
    { nombre: "Ron Havana Club", desc: "Incluye 2L de gaseosa negra o agua tónica.", precio: "Consultar" },
    { nombre: "Chivas Regal (13 años)", desc: "Incluye hielo.", precio: "Consultar" },
    { nombre: "Johnnie Walker Doble Black", desc: "Incluye hielo.", precio: "Consultar" },
    { nombre: "Tequila Espuela", desc: "Incluye 2 porciones de 16 limones y sal.", precio: "Consultar" },
    { nombre: "Tequila Espuela Rosado", desc: "Incluye 2 porciones de 16 limones y sal.", precio: "Consultar" },
    { nombre: "Tequila Gran Malo", desc: "Incluye 2 porciones de 16 limones y sal.", precio: "Consultar" },
    { nombre: "Jack Daniel's", desc: "Incluye hielo.", precio: "Consultar" },
    { nombre: "Jack Daniel's Honey", desc: "Incluye hielo.", precio: "Consultar" }
    ],
    4: [
    { nombre: "Choripapa", desc: "Porción de papas con chorizo en rodajas, acompañada de chimichurri y pico de gallo.", precio: 4.50 },
    { nombre: "Nachos con Queso", desc: "Totopos mexicanos con queso mozzarella derretido.", precio: 4.50 },
    { nombre: "Nachos con Chorizo", desc: "Totopos mexicanos con queso mozzarella derretido, porción de chorizo, acompañado con guacamole y pico de gallo.", precio: 6.50 },
    { nombre: "Copa Nina Mex", desc: "Totopos mexicanos con frijoles refritos, guacamole, porción de crema, decorado con pico de gallo.", precio: 8.50 },

    { nombre: "Michelada", desc: "Cerveza a tu elección + Paleta a tu elección. Con paleta Chamoyada es adicional $0.25.", sabores: [
        "Maracuyá Con Sal",
        "Maracuyá y Mango Con Sal",
        "Chamoyada (+$0.25)"
    ], precios: [
        { nombre: "Pilsener 330ml", precio: 4.00 },
        { nombre: "Club 330ml", precio: 4.25 },
        { nombre: "Stella Artois 330ml", precio: 4.50 },
        { nombre: "Heineken 330ml", precio: 4.50 },
        { nombre: "Heineken 0° 330ml", precio: 4.50 },
        { nombre: "Corona 330ml", precio: 4.75 },
        { nombre: "Modelo 330ml", precio: 5.00 },
        { nombre: "Modelo Negra 330ml", precio: 5.25 },
        { nombre: "Cerveza Artesanal 330ml", precio: 5.50 },
        { nombre: "Cerveza Artesanal 500ml", precio: 7.50 }
    ]},

    { nombre: "Agua Natural", desc: "", precio: 1.25 },
    { nombre: "Agua Mineral (Con Gas)", desc: "", precio: 1.50 },
    { nombre: "Gaseosa Personal", desc: "", precio: 1.25 },
    { nombre: "Té Helado", desc: "Té manzana verde, Té negro de Mandarina, Fresa y Limón, Horchata, Frutos Tropicales", precio: 1.50 },
    { nombre: "Jugos Naturales", desc: "", precio: 1.75 },
    { nombre: "Limonada Natural", desc: "", precio: 1.50 },
    { nombre: "Milkshake", desc: "Chocolate, Oreo o Café", precio: 2.50 },

    { nombre: "Espresso", desc: "", precio: 1.25 },
    { nombre: "Americano", desc: "", precio: 1.50 },
    { nombre: "Americano + Leche", desc: "", precio: 2.00 },
    { nombre: "Cappuccino", desc: "", precio: 2.00 },
    { nombre: "Mocaccino", desc: "", precio: 2.25 },
    { nombre: "Café Helado", desc: "", precio: 2.75 },
    { nombre: "Agua Aromática", desc: "", precio: 1.25 },
    { nombre: "Infusiones", desc: "Frutos Rojos, Frutas Deshidratadas, De temporada", precio: 3.00 }
    ]
};

const selector = document.getElementById("imageSelector");
const viewer = document.getElementById("imageViewer");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const indicator = document.getElementById("imageIndicator");

const productosContainer = document.createElement("div");
productosContainer.id = "productosContainer";
document.querySelector("main").appendChild(productosContainer);

const carritoContainer = document.createElement("div");
carritoContainer.id = "carritoContainer";
document.querySelector("main").appendChild(carritoContainer);

const enviarWhatsAppBtn = document.createElement("button");
enviarWhatsAppBtn.id = "enviarWhatsApp";
enviarWhatsAppBtn.textContent = "Enviar pedido por WhatsApp";
document.body.appendChild(enviarWhatsAppBtn);

let currentIndex = 0;
let currentCategory = selector.value;
let carrito = [];


function updateImage() {
    const currentImages = images[currentCategory];
    viewer.style.opacity = 0;

    setTimeout(() => {
        viewer.src = currentImages[currentIndex];
        viewer.style.opacity = 1;
        indicator.textContent = `${currentIndex + 1} / ${currentImages.length}`;
        const show = currentImages.length > 1;
        prevBtn.style.display = nextBtn.style.display = show ? 'block' : 'none';
    }, 200);
}

function changeCategory(category) {
    currentCategory = category;
    currentIndex = 0;
    updateImage();
    renderProductos();
}

function renderProductos() {
    productosContainer.innerHTML = "";
    const productos = opciones[currentCategory];
    productos.forEach(producto => {
        const div = document.createElement("div");
        div.classList.add("producto");

        
        const nombre = document.createElement("h3");
        nombre.textContent = producto.nombre;
        div.appendChild(nombre);

        
        if (producto.desc) {
            const desc = document.createElement("p");
            desc.textContent = producto.desc;
            div.appendChild(desc);
        }

        let selectSabor = null;
        if (producto.sabores && producto.sabores.length > 0) {
            selectSabor = document.createElement("select");
            producto.sabores.forEach(sabor => {
                const option = document.createElement("option");
                option.value = sabor;
                option.textContent = sabor;
                selectSabor.appendChild(option);
            });
            div.appendChild(selectSabor);
        }

        let selectPrecio = null;
        let precioBase = null;

        if (producto.precio !== null) {
            if (typeof producto.precio === "string" && producto.precio.includes("/")) {
                selectPrecio = document.createElement("select");
                const opcionesPrecio = producto.precio.split("/").map(p => p.trim());
                opcionesPrecio.forEach(op => {
                    const match = op.match(/^([\d.]+)/);
                    if (match) {
                        const option = document.createElement("option");
                        option.value = match[1]; 
                        option.textContent = op;
                        selectPrecio.appendChild(option);
                    }
                });
                div.appendChild(selectPrecio);
            } else if (!isNaN(producto.precio)) {
                precioBase = producto.precio;
                const precio = document.createElement("p");
                precio.textContent = `$${producto.precio.toFixed(2)}`;
                div.appendChild(precio);
            } else {
            
                const precio = document.createElement("p");
                precio.textContent = producto.precio;
                div.appendChild(precio);
            }
        }

        if ((precioBase !== null) || (selectPrecio !== null)) {
            const cantidad = document.createElement("input");
            cantidad.type = "number";
            cantidad.min = 1;
            cantidad.value = 1;
            div.appendChild(cantidad);

            const agregarBtn = document.createElement("button");
            agregarBtn.textContent = "Agregar";
            agregarBtn.onclick = () => {
                let nombreProducto = producto.nombre;
                let precioFinal = precioBase;

                if (selectSabor) {
                    nombreProducto += ` (${selectSabor.value})`;
                }

                if (selectPrecio) {
                    const opcionSeleccionada = selectPrecio.options[selectPrecio.selectedIndex];
                    nombreProducto += ` (${opcionSeleccionada.textContent.match(/\(\d+ml\)/) || ""})`;
                    precioFinal = parseFloat(opcionSeleccionada.value);
                }

                agregarAlPedido(nombreProducto, precioFinal, parseInt(cantidad.value));
            };
            div.appendChild(agregarBtn);
        }

        productosContainer.appendChild(div);
    });
    renderCarrito();
}

function agregarAlPedido(nombre, precio, cantidad) {
    const index = carrito.findIndex(item => item.nombre === nombre);
    if (index >= 0) {
        carrito[index].cantidad += cantidad;
    } else {
        carrito.push({ nombre, precio, cantidad });
    }
    renderCarrito();
}

function renderCarrito() {
    carritoContainer.innerHTML = "<h3>Pedido:</h3>";
    let total = 0;
    carrito.forEach(item => {
        const itemDiv = document.createElement("div");
        itemDiv.textContent = `${item.nombre} x${item.cantidad} — $${(item.precio * item.cantidad).toFixed(2)}`;
        carritoContainer.appendChild(itemDiv);
        total += item.precio * item.cantidad;
    });

    const totalDiv = document.createElement("div");
    totalDiv.innerHTML = `<strong>Total: $${total.toFixed(2)}</strong>`;
    carritoContainer.appendChild(totalDiv);

    enviarWhatsAppBtn.style.display = carrito.length > 0 ? "block" : "none";

    enviarWhatsAppBtn.onclick = () => {
        let mensaje = "Hola, quiero realizar el siguiente pedido:%0A";
        carrito.forEach(item => {
            mensaje += `${item.nombre} x${item.cantidad} — $${(item.precio * item.cantidad).toFixed(2)}%0A`;
        });
        mensaje += `Total: $${total.toFixed(2)}`;
        window.open(`https://wa.me/593988272737?text=${mensaje}`, "_blank");
    };
}


selector.addEventListener("change", () => changeCategory(selector.value));

prevBtn.addEventListener("click", () => {
    const currentImages = images[currentCategory];
    currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
    updateImage();
});

nextBtn.addEventListener("click", () => {
    const currentImages = images[currentCategory];
    currentIndex = (currentIndex + 1) % currentImages.length;
    updateImage();
});

document.addEventListener("DOMContentLoaded", () => {
    changeCategory(selector.value);
});
