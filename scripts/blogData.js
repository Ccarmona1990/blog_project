
const blogData = [
    {
        id: 1,
        title: "Mi post favorito",
        description: "La risa macabra de Light Yagami",
        content: "Esta es una escena de una serie de animación japonesa (anime) que muestra a un joven vestido de traje oscuro riendo de manera descontrolada y malévola, con la cabeza inclinada hacia atrás y los ojos brillando intensamente de un color rojo amenazante. Detrás de él se proyecta una sombra gigante y misteriosa contra una persiana metálica cerrada, lo que le da a la imagen una atmósfera muy dramática y de villano.",
        image: "./assets/light.avif"
    },
    {
        id: 2,
        title: "Mi tortuga favorita",
        description: "La tortuga mas tierna del mundo",
        content: "Es una ilustración digital de dibujos animados que muestra a una pequeña tortuga con un aspecto sumamente tierno y amigable. El personaje tiene una cabeza grande y verde con ojos enormes y brillantes, una expresión dulce en el rostro, un caparazón marrón y una pancita de color amarillo. El fondo es de un tono verde menta liso y suave que hace resaltar al tierno animalito.",
        image: "./assets/cute-turtle.avif"
    },
    {
        id: 3,
        title: "Mi hamburguesa favorita",
        description: "La hamburguesa mas deliciosa del mundo",
        content: "Se trata de una fotografía de una hamburguesa con queso doble muy vistosa y apetitosa, presentada sobre un fondo completamente blanco.\n Tiene dos carnes bien cocinadas, dos rebanadas de queso amarillo derretido, rodajas de tomate rojo fresco y una gran cantidad de lechuga verde y rizada que sobresale por los lados. Todo esto se encuentra dentro de un pan clásico con semillas de sésamo en la parte superior.",
        image: "./assets/cheeseburger.avif"
    }
];

function postsData () {
    for (const blogPost of blogData) {
        const postElement = document.createElement('article');
        postElement.classList.add('post');
        postElement.innerHTML = `
            <h3>${blogPost.title}</h3>
            <p>${blogPost.description}</p>
            <img src="${blogPost.image}" alt="${blogPost.title}">
            <p>${blogPost.content}</p>
        `;
    
        document.querySelector('.postsContainer').appendChild(postElement); 
    }
}
export default postsData;
