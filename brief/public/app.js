document.querySelectorAll('[data-share]').forEach(button => button.addEventListener('click', async () => {
  try {
    if (navigator.share) await navigator.share({title: document.title, url: location.href});
    else { await navigator.clipboard.writeText(location.href); button.textContent='링크 복사됨 ✓'; setTimeout(()=>button.textContent='공유 ↗',2200); }
  } catch (e) { if (e.name !== 'AbortError') button.textContent='주소를 복사해 주세요'; }
}));
document.querySelectorAll('[data-publish]').forEach(button => button.addEventListener('click', event => {
  if (!confirm('원문, 근거 링크, 공개 가능 여부를 검토했나요? 발행 즉시 외부에 공개됩니다.')) event.preventDefault();
}));
