/* Catálogo editable del vestidor de Daya — versión 0.6.
 * Todavía no se han definido las prendas y accesorios: cada categoría está vacía.
 * Cada item: {id:"id-unico",label:"Nombre",src:"assets/wardrobe/item.webp",
 * thumbnail:"assets/wardrobe/miniatura.webp", backSrc:"assets/wardrobe/pelo-trasero.webp"}
 * thumbnail y backSrc son opcionales; backSrc se usa con peinados que tienen parte trasera.
 * Las capas transparentes deben medir 832×1248 y coincidir con las coordenadas de avatar-base.webp.
 * Los vestidos excluyen automáticamente camisa y parte inferior, y viceversa.
 */
window.DAYA_WARDROBE={
 hair:[],
 hairAccessory:[],
 necklace:[],
 top:[],
 bottom:[],
 shoes:[],
 socks:[],
 dress:[]
};