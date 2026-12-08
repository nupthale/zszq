<template>
  <div :class="['zsui-tag', `zsui-tag--${size}`]" :style="customStyle">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

import propsDef from './props';

const props = defineProps(propsDef);

const theme = ref(document.documentElement.dataset.theme || '');

let themeObserver: MutationObserver | undefined;

onMounted(() => {
  themeObserver = new MutationObserver(() => {
    theme.value = document.documentElement.dataset.theme || '';
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
});

onBeforeUnmount(() => {
  themeObserver?.disconnect();
});

const colorMap = {
  neutral: {
    color: '#646a73',
    background: '#1f23291a',
  },
  blue: {
    color: '#245bdb',
    background: '#3370ff33',
  },
  red: {
    color: '#d83931',
    background: '#f54a4533',
  },
  green: {
    color: '#237b19',
    background: '#34c72433',
  },
  orange: {
    color: '#b26206',
    background: '#f803',
  },
};

const darkColorMap = {
  neutral: {
    color: '#000',
    background: '#e0e0e0',
  },
  blue: {
    color: '#000',
    background: '#25b2e5',
  },
  red: {
    color: '#000',
    background: '#d14642',
  },
  green: {
    color: '#000',
    background: '#51ba43',
  },
  orange: {
    color: '#000',
    background: '#f3871b',
  },
};

const customStyle = computed(() => {
  // 如果html上有data-theme为dark
  if (theme.value === 'dark') {
    return darkColorMap[props.color] || darkColorMap.neutral;
  }

  return colorMap[props.color] || colorMap.neutral;
});
</script>

<style lang="less">
.zsui-tag {
  display: inline-flex;
  -webkit-box-align: center;
  align-items: center;

  padding: 0 6px;
  border-radius: 4px;

  white-space: nowrap;
}

.zsui-tag--default {
  height: 24px;
  line-height: 24px;
}

.zsui-tag--small {
  font-size: 12px;
  font-weight: 400;
  height: 20px;
  line-height: 20px;
}
</style>
