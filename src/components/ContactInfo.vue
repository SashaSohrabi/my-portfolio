<template>
  <div class="contact-info">
    <!-- Social Links -->
    <ul class="contact-info__social">
      <li v-for="(social, index) in socialLinks" :key="index" class="contact-info__social-item">
        <a :href="social.href" target="_blank">
          <font-awesome-icon :icon="social.icon" class="contact-info__social-icon" />
        </a>
      </li>
    </ul>
  </div>
</template>

<script setup>
const { socialLinks } = defineProps({
  socialLinks: Array,
});
</script>

<style scoped lang="scss">
.contact-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;

  &__social {
    display: flex;
    gap: 1.5rem;
    list-style: none;
    padding: 0;
  }

  &__social-item {
    a {
      text-decoration: none;
      font-size: 3rem;
    }
  }
}
</style>
