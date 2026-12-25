<template>
  <svg
    class="loader-icon"
    xmlns="http://www.w3.org/2000/svg"
    :width="`${size}rem`"
    :height="`${size}rem`"
    viewBox="0 0 64 64"
    aria-hidden="true"
  >
    <path
      class="loader-icon__trail"
      d="M5 48c8-1 13-6 21-8"
      fill="none"
      :stroke="color"
      stroke-linecap="round"
      stroke-width="2.5"
    />
    <g class="loader-icon__plane">
      <path :fill="color" d="M15 34 59 8 43 57 34 39 15 34Z" />
      <path d="m34 39 25-31-31 26" fill="#fff" opacity="0.6" />
    </g>
  </svg>
</template>

<script setup>
defineProps({
  color: {
    type: String,
    default: '#339beb',
  },
  size: {
    type: Number,
    default: 2,
  },
});
</script>

<style scoped lang="scss">
.loader-icon {
  overflow: visible;

  &__plane {
    transform-box: fill-box;
    transform-origin: center;
    animation: paper-plane-send 1.5s ease-in-out infinite;
  }

  &__trail {
    stroke-dasharray: 2 4;
    animation: paper-plane-trail 1.5s linear infinite;
  }
}

@keyframes paper-plane-send {
  0% {
    opacity: 0;
    transform: translate(-5px, 5px) scale(0.75);
  }

  18% {
    opacity: 1;
  }

  62% {
    opacity: 1;
    transform: translate(3px, -3px) scale(1);
  }

  82%,
  100% {
    opacity: 0;
    transform: translate(12px, -12px) scale(0.85);
  }
}

@keyframes paper-plane-trail {
  from {
    stroke-dashoffset: 6;
  }

  to {
    stroke-dashoffset: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .loader-icon__plane,
  .loader-icon__trail {
    animation: none;
  }
}
</style>
