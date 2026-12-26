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
.phones { padding: 28px 0; background: var(--phone-ground); border-radius: 8px; display: flex; justify-content: center; align-items: flex-start; font-size: 0.8125rem; line-height: 1.35; }
.phone {
  display: flex;
  flex-direction: column;
  width: 196px;
  /* The shape of a real phone at every width. */
  aspect-ratio: 196 / 404;
  flex-shrink: 0;
  padding: 30px 14px 14px;
  background: var(--screen);
  border: 5px solid var(--phone);
  border-radius: 30px;
}
.phone small { font-size: 0.75rem; color: var(--ink-soft); }
.ringing { position: relative; margin: 40px 0 -12px -14px; align-items: center; background: var(--screen); }
.user { font-size: 1.0625rem; margin-bottom: 14px; }
.pill {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  margin-bottom: 7px;
  border-radius: 20px;
  background: var(--range);
}
.dot { width: 11px; height: 11px; border-radius: 50%; background: var(--accent2); }
.switch { width: 28px; height: 16px; border-radius: 8px; background: radial-gradient(circle at 20px 8px, var(--screen) 5px, transparent 5.5px) var(--accent2); }
.recent { flex: 1; padding: 12px 14px; border-radius: 18px; background: var(--range); }
.call { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; }
.call + .call { border-top: 1px solid var(--rule); }
.call span small { display: block; }
.tabs { display: flex; margin-top: 10px; padding: 4px; border-radius: 22px; background: var(--accent2); color: var(--screen); }
.tabs span { flex: 1; display: grid; place-items: center; height: 32px; border-radius: 18px; }
.tabs .on { background: var(--screen); color: var(--accent2); }
.lang { font-size: 1.6875rem; line-height: 1.3; }
.actions { display: flex; justify-content: space-between; width: 100%; margin-top: auto; padding: 0 8px 14px; }
.actions span { display: flex; flex-direction: column; align-items: center; gap: 7px; font-size: 0.75rem; }
.actions i { display: grid; place-items: center; width: 50px; height: 50px; border-radius: 50%; color: var(--screen); }
.no { background: var(--red); }
.yes { background: var(--accent2); }

@media (max-width: 600px) {
  .phones { padding: 20px 10px 28px; font-size: 0.75rem; }
  .phone { width: 168px; flex-shrink: 1; padding: 20px 10px 10px; border-radius: 26px; }
  .user { margin-bottom: 8px; }
  .pill { padding: 7px 12px; margin-bottom: 6px; }
  .recent { padding: 9px 10px; }
  .call { padding: 5px 0; }
  .tabs { margin-top: 8px; }
  .ringing { margin-left: -22px; }
  .actions { padding: 0 2px 10px; }
  .actions i { width: 44px; height: 44px; }
}
@media (max-width: 380px) {
  .ringing { margin-left: -28px; }
  .call + .call, .call > small { display: none; }
  .tabs span { height: 26px; }
  .actions i { width: 38px; height: 38px; }
}
</style>
