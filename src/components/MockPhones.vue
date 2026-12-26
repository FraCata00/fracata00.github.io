<script setup>
import { mdiAccountOutline, mdiHomeOutline, mdiPhone, mdiPhoneHangup, mdiPhoneIncoming } from '@mdi/js'
import { useI18n } from 'vue-i18n'

const m = useI18n().tm('mockPhones')
</script>

<template>
  <div class="phones" role="img" :aria-label="m.alt">
    <div class="phone home">
      <small>{{ m.welcome }}</small>
      <b class="user">{{ m.user }}</b>
      <div class="pill">{{ m.connected }} <i class="dot" /></div>
      <div class="pill">{{ m.available }} <i class="switch" /></div>
      <div class="recent">
        <b>{{ m.recent }}</b>
        <div v-for="c in m.calls" :key="c.when" class="call">
          <span>{{ c.lang }}<small>{{ c.when }}</small></span>
          <small>{{ c.length }}</small>
        </div>
      </div>
      <div class="tabs">
        <span class="on"><v-icon :icon="mdiHomeOutline" size="18" /></span>
        <span><v-icon :icon="mdiPhoneIncoming" size="18" /></span>
        <span><v-icon :icon="mdiAccountOutline" size="18" /></span>
      </div>
    </div>

    <div class="phone ringing">
      <small>{{ m.incoming.title }}</small>
      <b class="lang">{{ m.incoming.lang }}</b>
      <small>{{ m.incoming.topic }}</small>
      <div class="actions">
        <span><i class="no"><v-icon :icon="mdiPhoneHangup" size="22" /></i>{{ m.incoming.decline }}</span>
        <span><i class="yes"><v-icon :icon="mdiPhone" size="22" /></i>{{ m.incoming.accept }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.phones { display: flex; justify-content: center; font-size: 13px; line-height: 1.35; }
.phone {
  display: flex;
  flex-direction: column;
  width: 196px;
  height: 404px;
  flex-shrink: 0;
  padding: 30px 14px 14px;
  background: var(--paper);
  border: 5px solid var(--code-bg);
  border-radius: 30px;
  box-shadow: 0 24px 44px -26px rgba(43, 38, 34, 0.6);
}
[data-theme='dark'] .phone { border-color: var(--rule); }
.phone small { font-size: 11.5px; color: var(--ink-soft); }
.ringing { position: relative; margin: 44px 0 0 -34px; align-items: center; background: linear-gradient(var(--paper2), var(--paper)); }
.user { font-size: 17px; margin-bottom: 14px; }
.pill {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  margin-bottom: 7px;
  border-radius: 20px;
  background: var(--paper2);
}
.dot { width: 11px; height: 11px; border-radius: 50%; background: var(--accent2); }
.switch { width: 28px; height: 16px; border-radius: 8px; background: radial-gradient(circle at 20px 8px, var(--paper) 5px, transparent 5.5px) var(--accent2); }
.recent { flex: 1; padding: 12px 14px; border-radius: 18px; background: color-mix(in srgb, var(--accent) 11%, var(--paper)); }
.call { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; }
.call + .call { border-top: 1px solid var(--rule); }
.call span small { display: block; }
.tabs { display: flex; margin-top: 10px; padding: 4px; border-radius: 22px; background: var(--accent); color: var(--paper); }
.tabs span { flex: 1; display: grid; place-items: center; height: 32px; border-radius: 18px; }
.tabs .on { background: var(--paper); color: var(--accent); }
.lang { font-size: 27px; line-height: 1.3; }
.actions { display: flex; justify-content: space-between; width: 100%; margin-top: auto; padding: 0 8px 14px; }
.actions span { display: flex; flex-direction: column; align-items: center; gap: 7px; font-size: 12px; }
.actions i { display: grid; place-items: center; width: 50px; height: 50px; border-radius: 50%; color: var(--paper); }
.no { background: var(--accent); }
.yes { background: var(--accent2); }

@media (max-width: 400px) {
  .phone { width: 178px; }
}
</style>
