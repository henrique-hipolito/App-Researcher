// Temas da Frente 3 e os apps escolhidos para cada um (ids da App Store).
// Escolhidos a partir de reports/gaps-2026-12-09.md e de buscas por termo na loja brasileira (09/12/2026).
export const THEMES = {
  calorias: {
    label: 'Calorias e dieta',
    apps: {
      6480417616: 'Cal AI',
      1553503471: 'MacroFactor',
      297368629: 'Lose It!',
      341232718: 'MyFitnessPal',
      946099227: 'Yazio',
      1064020872: 'Foodvisor',
      6761790660: 'Monju (GLP-1)',
    },
  },
  treino: {
    label: 'Treino por assinatura',
    apps: {
      1502936453: 'LADDER',
      1573298047: 'STNDRD',
      6504535443: 'Befit',
      1458862350: 'Hevy',
      1524374229: 'Gym WP',
    },
  },
  orcamento: {
    label: 'Orçamento pessoal',
    apps: {
      1130616675: 'Rocket Money',
      1010865877: 'YNAB',
      921838244: 'Mobills',
      677699286: 'Organizze',
      6749781755: 'Pierre',
    },
  },
  motoristas: {
    label: 'Motoristas e entregadores de app',
    apps: {
      1215991382: 'Gridwise',
      1586902173: 'Solo',
      578830929: 'MileIQ',
      6756681755: 'Corridex',
      6777606913: 'Corrida Lucrativa',
      6772281947: 'GiraLucro',
      6502668888: 'CPMA',
    },
  },
  habilitacao: {
    label: 'Prova de habilitação',
    apps: {
      1394069110: 'Zutobi',
      1625234008: 'DMV Practice Test',
      1402345294: 'Simulado Provas CNH',
      1012356217: 'Simulado Detran Simulados CNH',
      6569225445: 'Simulado CNH: Prova 2026',
      684203767: 'Simulado Detran.SP',
    },
  },
};

// Coleta avaliações num país só se a loja dele tiver pelo menos este número de avaliações.
export const MIN_RATINGS_TO_COLLECT = 30;
