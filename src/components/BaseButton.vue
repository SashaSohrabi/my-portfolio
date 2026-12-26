<template>
  <component
    :is="tag"
    :href="href"
    v-bind="buttonAttributes"
    class="base-button"
    :class="buttonClasses"
    @click="handleClick"
  >
    <span class="base-button__content">
      <slot></slot>
    </span>
    <span class="base-button__background-icon" aria-hidden="true">
      <font-awesome-icon :icon="backgroundIcon" />
    </span>
  </component>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  href: { type: String },
  target: { type: String },
  type: { type: String },
  variant: { type: String, default: 'primary' },
});

const backgroundIcon = computed(() =>
  props.variant === 'secondary' ? 'fa-solid fa-envelope' : 'fa-solid fa-laptop-code',
);

const emit = defineEmits(['click']);

const tag = computed(() => (props.href ? 'a' : 'button'));
const buttonAttributes = computed(() => {
  if (props.href) {
    return { role: 'button', target: props.target };
  }
  return { type: props.type || 'button' };
});

const handleClick = (event) => {
  if (!props.href) {
    emit('click', event);
  }
};

const buttonClasses = computed(() => [`base-button--${props.variant}`]);
</script>

<style scoped lang="scss">
.base-button {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 22rem;
  min-width: 20rem;
  min-height: 5.6rem;
  padding: 1.2rem 3rem;
  font-weight: 400;
  font-size: 1.6rem;
  border-radius: 0.4rem;
  text-decoration: none;
  cursor: pointer;
  border: 1px solid transparent;
  box-shadow:
    inset 0 0 0 2px var(--button-highlight),
    0 0 10px var(--button-glow);
  @include transition(box-shadow, 0.4s);

  &__content {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
  }

  &__background-icon {
    position: absolute;
    z-index: 1;
    top: 50%;
    right: -9rem;
    font-size: 6rem;
    opacity: 0.45;
    transform: translateY(-50%) scale(0.7);
    pointer-events: none;
    transition:
      right 0.4s ease,
      transform 0.2s ease;

    :deep(svg) {
      display: block;
      width: 1em;
      height: 1em;
    }
  }

  :deep(.base-button__code-icon),
  :deep(.base-button__send-icon) {
    transition: transform 0.6s ease;
  }

  &__content :deep(svg) {
    position: absolute;
    top: 50%;
    left: -0.5rem;
    margin: 0;
    transform: translateY(-50%);
  }

  &:focus-visible {
    outline: 3px solid rgba($picton-blue, 0.45);
    outline-offset: 3px;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.65;
    pointer-events: none;
  }

  &--primary {
    --button-highlight: #{rgba($white, 0.16)};
    --button-glow: #{rgba($picton-blue, 0.5)};
    --button-hover-glow: #{rgba($picton-blue, 0.7)};

    background-color: $picton-blue;
    background-image: linear-gradient(to right bottom, rgba($white, 0.04), rgba($white, 0.3));
    color: $white;
  }

  &--secondary {
    --button-highlight: #{rgba($picton-blue, 0.1)};
    --button-glow: #{rgba($picton-blue, 0.25)};
    --button-hover-glow: #{rgba($picton-blue, 0.45)};

    background-color: $white;
    background-image: none;
    color: $picton-blue;
    border-color: $picton-blue;
  }

  &:hover,
  &:focus-visible {
    box-shadow:
      inset 0 0 0 2px var(--button-highlight),
      0 0 30px var(--button-hover-glow);
  }

  &:hover .base-button__background-icon,
  &:focus-visible .base-button__background-icon {
    right: -1.5rem;
    transform: translateY(-50%) scale(1);
  }

  &:hover :deep(.base-button__code-icon),
  &:focus-visible :deep(.base-button__code-icon),
  &:hover :deep(.base-button__send-icon),
  &:focus-visible :deep(.base-button__send-icon) {
    transform: translateY(-50%) scale(1.2);
  }

  @include respond-to('large') {
    max-width: 20rem;
    min-width: 18rem;
    min-height: 5.2rem;
    padding: 1rem 2.5rem;
    font-size: 1.5rem;

    &__background-icon {
      font-size: 5.5rem;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .base-button {
    transition: none;

    &__background-icon,
    :deep(.base-button__code-icon),
    :deep(.base-button__send-icon) {
      transition: none;
    }
  }
}
</style>
