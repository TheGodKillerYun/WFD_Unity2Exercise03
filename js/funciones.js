const { createApp } = Vue;

createApp({
    data() {
        return {
            titulo: "Kitsu Anime Database",
            animes: [],
            busqueda: "",
            seleccionado: null,
            verModal: false,
            cargando: false
        }
    },
    computed: {
        animesFiltrados() {
            // Kitsu trae los nombres en attributes.canonicalTitle
            return this.animes.filter(a => 
                a.attributes.canonicalTitle.toLowerCase().includes(this.busqueda.toLowerCase())
            );
        },
        // CÁLCULO: Promedio de popularidad de los resultados
        promedioPuntaje() {
            if (this.animesFiltrados.length === 0) return 0;
            const suma = this.animesFiltrados.reduce((acc, a) => acc + parseFloat(a.attributes.averageRating || 0), 0);
            return (suma / this.animesFiltrados.length).toFixed(2);
        },
        // BARRA DE PROGRESO: Usamos el averageRating que ya viene de 0 a 100
        porcentajeCalidad() {
            if (this.animesFiltrados.length === 0) return 0;
            // Calculamos cuántos tienen más de 75 de puntuación
            const tops = this.animesFiltrados.filter(a => parseFloat(a.attributes.averageRating) >= 75).length;
            return Math.round((tops / this.animesFiltrados.length) * 100);
        }
    },
    methods: {
        async buscarAnime() {
            this.cargando = true;
            try {
                // Nueva URL de Kitsu API
                const res = await axios.get(`https://kitsu.io/api/edge/anime?filter[text]=${this.busqueda}&page[limit]=12`);
                this.animes = res.data.data; // Kitsu también devuelve un array 'data'
            } catch (e) {
                console.error("Error en la petición");
            } finally {
                this.cargando = false;
            }
        },
        abrirDetalle(anime) {
            this.seleccionado = anime;
            this.verModal = true;
        }
    }
}).mount('#app');