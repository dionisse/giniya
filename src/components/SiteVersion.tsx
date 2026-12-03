import { useEffect, useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';

const COPY = {
  fr: {
    label: 'Version',
    modified: 'modifiée localement',
    unknown: 'état local inconnu',
    unavailable: 'Version non identifiée',
  },
  en: {
    label: 'Version',
    modified: 'locally modified',
    unknown: 'local state unknown',
    unavailable: 'Version not identified',
  },
  de: {
    label: 'Version',
    modified: 'lokal geändert',
    unknown: 'lokaler Status unbekannt',
    unavailable: 'Version nicht identifiziert',
  },
  es: {
    label: 'Versión',
    modified: 'modificada localmente',
    unknown: 'estado local desconocido',
    unavailable: 'Versión no identificada',
  },
};
interface Version {
  revision: string | null;
  branch: string | null;
  dirty: boolean | null;
}

export default function SiteVersion() {
  const { lang } = useLanguage();
  const [version, setVersion] = useState<Version | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch('/version.json', { cache: 'no-store', signal: controller.signal })
      .then(async (response) => (response.ok ? response.json() : null))
      .then((data: unknown) => {
        if (controller.signal.aborted || !data || typeof data !== 'object')
          return;
        const value = data as Record<string, unknown>;
        if (
          value.schemaVersion !== 1 ||
          !(
            value.revision === null ||
            (typeof value.revision === 'string' &&
              /^[0-9a-f]{40}$/.test(value.revision))
          ) ||
          !(
            value.branch === null ||
            (typeof value.branch === 'string' && value.branch.length <= 200)
          ) ||
          !(value.dirty === null || typeof value.dirty === 'boolean')
        )
          return;
        setVersion({
          revision: value.revision as string | null,
          branch: value.branch as string | null,
          dirty: value.dirty as boolean | null,
        });
      })
      .catch(() => {
        /* Un diagnostic indisponible ne doit jamais bloquer le site. */
      });
    return () => controller.abort();
  }, []);
  if (!version) return null;
  const copy = COPY[lang];
  return (
    <a
      href="/version.json"
      target="_blank"
      rel="noopener noreferrer"
      data-site-version={version.revision ?? 'unknown'}
      title={[version.branch, version.revision].filter(Boolean).join(' — ')}
      className="w-fit max-w-full break-words text-xs text-[#F9F4EC]/70 underline decoration-[#F9F4EC]/30 underline-offset-4 hover:text-[#F9F4EC]"
    >
      {version.revision
        ? `${copy.label} ${version.revision.slice(0, 7)}`
        : copy.unavailable}
      {version.dirty === true
        ? ` · ${copy.modified}`
        : version.dirty === null
          ? ` · ${copy.unknown}`
          : ''}
    </a>
  );
}
