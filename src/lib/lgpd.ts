import { LGPDRedactedItem, LGPDSanitizationResult } from '@/types/cuidasimples';

/**
 * Termos institucionais, de eixos, oficinas, dias da semana e cargos da OSC
 * que NÃO representam nomes próprios de menores ou beneficiários.
 */
const SAFE_PROPER_PHRASES = new Set([
  'programa quem ama cuida',
  'quem ama cuida',
  'cuidasimples',
  'agitatron',
  'recife',
  'pernambuco',
  'cecre',
  'educação infantil',
  'cultura e esporte',
  'autonomia e renda',
  'roda de capoeira',
  'oficina de ballet',
  'oficina de teatro',
  'treino de jiu-jitsu',
  'jiu-jitsu',
  'musicalização infantil',
  'qualificação profissional',
  'relatório mensal',
  'envio de relatórios',
  'logística de lanches',
  'whatsapp',
  'instagram',
  'lgpd',
  'eca',
  'pmi-df',
  'segunda-feira',
  'terça-feira',
  'quarta-feira',
  'quinta-feira',
  'sexta-feira',
  'sábado',
  'domingo',
  'educadora ana clara',
  'ana clara',
  'marcos vinícius',
  'beatriz lima',
  'carlos eduardo',
  'fernanda rocha',
]);

const SAFE_SINGLE_WORDS = new Set([
  'o',
  'a',
  'os',
  'as',
  'um',
  'uma',
  'no',
  'na',
  'do',
  'da',
  'de',
  'em',
  'com',
  'para',
  'por',
  'hoje',
  'ontem',
  'amanhã',
  'segunda',
  'terça',
  'quarta',
  'quinta',
  'sexta',
  'sábado',
  'domingo',
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
  'concluímos',
  'finalizamos',
  'realizamos',
  'iniciamos',
  'começamos',
  'fizemos',
  'precisamos',
  'falta',
  'turma',
  'oficina',
  'roda',
  'treino',
  'ballet',
  'capoeira',
  'teatro',
  'musicalização',
  'cecre',
  'recife',
  'programa',
  'quem',
  'ama',
  'cuida',
  'educação',
  'infantil',
  'cultura',
  'esporte',
  'autonomia',
  'renda',
  'mulheres',
  'crianças',
  'famílias',
  'parceiros',
  'doadores',
  'boletim',
  'resumo',
  'destaques',
  'indicadores',
  'educadora',
  'prof',
  'professor',
  'professora',
  'voluntária',
  'voluntário',
  'mestre',
  'assistente',
  'social',
]);

/**
 * Lista de prenomes brasileiros comuns para detectar menções de nomes simples
 * quando acompanhados de contexto de pessoa/menor (ex.: "o João faltou", "aluna Sofia").
 */
const COMMON_FIRST_NAMES = new Set([
  'joão',
  'maria',
  'pedro',
  'ana',
  'lucas',
  'gabriel',
  'miguel',
  'arthur',
  'heitor',
  'davi',
  'bernardo',
  'théo',
  'theo',
  'rafael',
  'mateus',
  'matheus',
  'enzo',
  'guilherme',
  'nicolas',
  'lorenzo',
  'samuel',
  'henrique',
  'gustavo',
  'felipe',
  'caio',
  'vitor',
  'victor',
  'kauã',
  'kaua',
  'ryan',
  'helena',
  'alice',
  'laura',
  'valentina',
  'sofia',
  'sophia',
  'isabella',
  'isabela',
  'manuela',
  'júlia',
  'julia',
  'heloísa',
  'heloisa',
  'luiza',
  'luísa',
  'lorena',
  'lívia',
  'livia',
  'giovanna',
  'beatriz',
  'clara',
  'cecília',
  'cecilia',
  'mariana',
  'lara',
  'yasmin',
  'eduarda',
  'rebeca',
  'gabriela',
  'letícia',
  'leticia',
  'amanda',
  'camila',
  'bruna',
  'carla',
  'rosa',
  'josé',
  'antônio',
  'carlos',
  'paulo',
  'marcos',
  'tiago',
  'thiago',
  'bruno',
  'diego',
  'rodrigo',
  'danilo',
]);

const HEALTH_TERMS: Array<{ pattern: RegExp; label: string }> = [
  {
    pattern:
      /(?<![A-Za-zÀ-ÖØ-öø-ÿ])(gripe|febre|asma|alergia|autismo|tea|tdah|depressão|ansiedade|virose|dengue|covid|pneumonia|bronquite|convulsão|hospital|upa|pronto-socorro|medicação|remédio|psicólogo|psiquiatra|tratamento médico|violência doméstica|vulnerabilidade grave)(?![A-Za-zÀ-ÖØ-öø-ÿ])/gi,
    label: 'Dado sensível de saúde/acompanhamento (LGPD Art. 11)',
  },
];

function dedupeRedactions(items: LGPDRedactedItem[]): LGPDRedactedItem[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = `${item.original.toLowerCase()}::${item.categoria}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/**
 * Trava Determinística de Privacidade LGPD / ECA.
 * Remove e anonimiza:
 *  - CPFs, telefones, e-mails e endereços residenciais
 *  - Nomes próprios de menores/beneficiários (compostos ou simples em contexto)
 *  - Idades individuais de menores (preservando faixas etárias institucionais como "2-5 anos")
 *  - Termos sensíveis de saúde ou condição clínica
 */
export function sanitizeLGPD(input: string): LGPDSanitizationResult {
  if (!input || !input.trim()) {
    return {
      originalText: input,
      sanitizedText: input,
      hadSensitiveData: false,
      redactedItems: [],
    };
  }

  let sanitized = input;
  const redactedItems: LGPDRedactedItem[] = [];

  // 1. CPF
  sanitized = sanitized.replace(/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g, (match) => {
    redactedItems.push({
      original: match,
      categoria: 'Documento pessoal / CPF (LGPD)',
      substituicao: '[documento protegido]',
    });
    return '[documento protegido]';
  });

  // 2. E-mail
  sanitized = sanitized.replace(
    /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g,
    (match) => {
      redactedItems.push({
        original: match,
        categoria: 'Contato pessoal / E-mail (LGPD)',
        substituicao: '[e-mail protegido]',
      });
      return '[e-mail protegido]';
    }
  );

  // 3. Telefone / WhatsApp
  sanitized = sanitized.replace(
    /(?:\+?55\s?)?(?:\(?\d{2}\)?\s?)?9\d{4}-?\d{4}\b/g,
    (match) => {
      redactedItems.push({
        original: match,
        categoria: 'Telefone pessoal (LGPD)',
        substituicao: '[telefone protegido]',
      });
      return '[telefone protegido]';
    }
  );

  // 4. Endereço residencial (ex.: "Rua das Flores, 120")
  sanitized = sanitized.replace(
    /\b(?:Rua|Avenida|Av\.|Travessa|Beco)\s+[A-ZÀ-Ö][A-Za-zÀ-ÖØ-öø-ÿ\s]{2,35}(?:,\s*(?:nº?\s*)?\d+[A-Za-z]?)?/g,
    (match) => {
      redactedItems.push({
        original: match.trim(),
        categoria: 'Endereço residencial (LGPD/ECA)',
        substituicao: '[endereço protegido]',
      });
      return '[endereço protegido]';
    }
  );

  // 5. Nomes compostos (2 ou 3 palavras capitalizadas, ex.: "João Pedro", "Maria Clara", "Ana Beatriz Silva")
  sanitized = sanitized.replace(
    /(?:(?:\b(?:O|A|o|a|do|da|ao|à|criança|aluno|aluna|menino|menina|jovem|adolescente|mãe|dona|sr\.|sra\.)\s+))?([A-ZÀ-Ö][a-zà-öø-ÿ]{1,20}(?:\s+(?:de|da|do|dos|das)\s+)?\s+[A-ZÀ-Ö][a-zà-öø-ÿ]{1,20}(?:\s+[A-ZÀ-Ö][a-zà-öø-ÿ]{1,20})?)/g,
    (fullMatch, candidateName: string) => {
      const normalized = candidateName.trim().toLowerCase();
      if (SAFE_PROPER_PHRASES.has(normalized)) {
        return fullMatch;
      }

      const words = normalized.split(/\s+/);
      const allWordsSafe = words.every((w) => SAFE_SINGLE_WORDS.has(w));
      if (allWordsSafe) {
        return fullMatch;
      }

      // Evita falso positivo em inícios de frase que não são nomes (ex.: "Sexta Feira")
      const startsWithKnownFirstName = COMMON_FIRST_NAMES.has(words[0]);
      const hasPersonPrefix =
        /^(?:o|a|do|da|ao|à|criança|aluno|aluna|menino|menina|jovem|adolescente|mãe|dona|sr\.|sra\.)\s+/i.test(
          fullMatch
        );

      if (!startsWithKnownFirstName && !hasPersonPrefix) {
        return fullMatch;
      }

      redactedItems.push({
        original: candidateName.trim(),
        categoria: 'Nome próprio de beneficiário(a) (ECA/LGPD)',
        substituicao: '[beneficiário(a) protegido(a)]',
      });

      return fullMatch.replace(candidateName, '[beneficiário(a) protegido(a)]');
    }
  );

  // 6. Nome simples precedido de artigo ou contexto explícito (ex.: "o João faltou", "aluna Sofia")
  sanitized = sanitized.replace(
    /\b(O|A|o|a|criança|aluno|aluna|menino|menina|jovem|dona)\s+([A-ZÀ-Ö][a-zà-öø-ÿ]{2,18})(?![A-Za-zÀ-ÖØ-öø-ÿ])/g,
    (fullMatch, prefix: string, firstName: string) => {
      const lower = firstName.toLowerCase();
      if (SAFE_SINGLE_WORDS.has(lower) || !COMMON_FIRST_NAMES.has(lower)) {
        return fullMatch;
      }
      redactedItems.push({
        original: firstName,
        categoria: 'Nome próprio de beneficiário(a) (ECA/LGPD)',
        substituicao: '[beneficiário(a) protegido(a)]',
      });
      return `${prefix} [beneficiário(a) protegido(a)]`;
    }
  );

  // 7. Idades individuais de menores (evitando faixas institucionais como "2-5 anos" ou "2 a 5 anos")
  sanitized = sanitized.replace(
    /(?<![\d–-])(?:(?:de|com|tem)\s+)?(\b(?:1[0-7]|[1-9])\s+anos?\b|\b\d{1,2}\s+meses\b)/gi,
    (fullMatch, ageSegment: string, offset: number, source: string) => {
      const before = source.slice(Math.max(0, offset - 8), offset);
      // Preserva "2-5 anos", "2–5 anos" ou "2 a 5 anos" (faixa etária de turma CECRE)
      if (/\d\s*(?:[-–]|a)\s*$/i.test(before)) {
        return fullMatch;
      }
      redactedItems.push({
        original: ageSegment.trim(),
        categoria: 'Idade de menor (ECA)',
        substituicao: '[idade protegida]',
      });
      return fullMatch.replace(ageSegment, '[idade protegida]');
    }
  );

  // 8. Termos sensíveis de saúde / condição clínica
  for (const rule of HEALTH_TERMS) {
    sanitized = sanitized.replace(rule.pattern, (match) => {
      redactedItems.push({
        original: match,
        categoria: rule.label,
        substituicao: '[questão de saúde omitida]',
      });
      return '[questão de saúde omitida]';
    });
  }

  // Limpeza de espaços duplicados sem alterar quebras de linha
  sanitized = sanitized.replace(/[ \t]{2,}/g, ' ').trim();

  const deduped = dedupeRedactions(redactedItems);

  return {
    originalText: input,
    sanitizedText: sanitized,
    hadSensitiveData: deduped.length > 0,
    redactedItems: deduped,
  };
}
