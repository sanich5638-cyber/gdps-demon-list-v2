Vue.createApp({
    data() {
        return {
            message: "worked",
            demons: [],
            selectedDemon: null
        }
    },
    async mounted() {
        try {
            const response = await fetch('/data/_list.json');
            const demonList = await response.json();
            this.demons = demonList;
            this.message = `demons loaded ${demonList.length}`;
        } catch (error) {
            this.message = "error of data";
        }
    }
}).mount('#app');
