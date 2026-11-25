// Client Supabase paresseux (lazy) : le module @supabase/supabase-js n'est
// chargé qu'au premier appel effectif, afin de ne pas casser le chargement
// de l'application quand les variables d'environnement ne sont pas configurées
// (pas de .env). Sans clés, les appels retournent une erreur explicite.

interface SupabaseResult {
  error: unknown;
  data?: unknown;
}

interface SupabaseQuery {
  insert: (rows: unknown[] | unknown) => Promise<SupabaseResult>;
  select: () => Promise<SupabaseResult>;
}

interface SupabaseClient {
  from: (table: string) => SupabaseQuery;
}

type SupabaseLike = {
  from: (table: string) => SupabaseQuery;
};

let clientPromise: Promise<SupabaseClient | null> | null = null;

function loadClient(): Promise<SupabaseClient | null> {
  if (!clientPromise) {
    clientPromise = import('@supabase/supabase-js').then(({ createClient }) => {
      const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
      const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
      if (!url || !anonKey) return null;
      return createClient(url, anonKey) as unknown as SupabaseClient;
    });
  }
  return clientPromise;
}

export const supabase: SupabaseLike = {
  from(table: string) {
    return {
      insert: async (rows: unknown[] | unknown) => {
        const client = await loadClient();
        if (!client) {
          return {
            error: new Error(
              'Supabase non configuré — définir VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY dans le .env.'
            ),
          };
        }
        return client.from(table).insert(rows);
      },
      select: async () => {
        const client = await loadClient();
        if (!client) {
          return { data: [], error: new Error('Supabase non configuré.') };
        }
        return client.from(table).select();
      },
    };
  },
};
