<template>
  <section class="contact" :style="backgroundStyle">
    <h1 class="contact__title">{{ contactContent.title }}</h1>
    <p class="contact__description">{{ contactContent.description }}</p>
    <div class="contact__container">
      <ContactForm v-bind="contactContent.contactForm" />
      <ContactInfo :socialLinks="contactContent.socialLinks" />
    </div>
  </section>
</template>

<script setup>
import { useMetaTags } from '@/composables/useMetaTags';
import { useBackgroundStyle } from '@/composables/useBackgroundStyle';
import { computed } from 'vue';
import { useContentStore } from '@/stores/contentStore';
import ContactForm from '@/components/ContactForm.vue';
import ContactInfo from '@/components/ContactInfo.vue';

const props = defineProps({
  routeName: String,
});

const contentStore = useContentStore();
const contactContent = computed(() => contentStore.content?.contactMe);

const backgroundStyle = useBackgroundStyle(contactContent.value?.backgroundImageUrl);

useMetaTags(props.routeName);
</script>

<style scoped lang="scss">
.contact {
  padding: 7rem 0;
  min-height: 100vh;

  &__title,
  &__description {
    text-align: center;
  }

  &__title {
    color: $picton-blue;
  }

  &__description {
    margin-bottom: 2rem;
  }

  &__container {
    padding: 3rem 0;
    background-color: transparent;
    width: calc(100% - 4rem);
    max-width: 60rem;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3rem;

    .contact-form {
      width: 100%;
      min-width: 0;
    }
  }

  @include respond-to('medium') {
    padding: 10rem 0;
  }
}
</style>
