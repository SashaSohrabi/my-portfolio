import { defineStore } from 'pinia';

export const useContentStore = defineStore('content', {
  state: () => ({
    content: {},
    error: null,
  }),
  actions: {
    async fetchContent() {
      try {
        const response = await fetch(import.meta.env.VITE_GITHUB_CONTENT_URL, {
          headers: {
            Accept: 'application/vnd.github.v3.raw',
          },
        });

        if (!response.ok) {
          throw new Error(`Failed to load content: ${response.status} ${response.statusText}`);
        }

        this.content = await response.json();
        this.error = null;
      } catch (error) {
        console.error('Error fetching JSON:', error);
        this.error = error;
      }
    },

    async fetchData() {
      await this.fetchContent();
    },
  },
});
