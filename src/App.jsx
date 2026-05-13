import { useState, useEffect } from "react";

/* ─── Tokens ────────────────────────────────────────────── */
const T = {
  cream: "#F8F4EF", sand: "#EDE6DA", stone: "#C5BAB0",
  moss: "#3A5245", forest: "#1F3028", terra: "#B05A3E",
  blush: "#E4BBA8", ink: "#1A1A1A", muted: "#7A7166",
  white: "#FFFFFF", warn: "#9B7040",
};
const ff = { serif: "'Playfair Display', Georgia, serif", sans: "'DM Sans', 'Helvetica Neue', sans-serif" };

/* ─── SVG Icons ─────────────────────────────────────────── */
const Ic = ({ n, sz = 18, col = T.moss, sw = 1.5 }) => {
  const a = { stroke: col, strokeWidth: sw, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" };
  const v = "0 0 24 24";
  const icons = {
    home:     <svg width={sz} height={sz} viewBox={v}><path {...a} d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1z"/><path {...a} d="M9 21V12h6v9"/></svg>,
    leaf:     <svg width={sz} height={sz} viewBox={v}><path {...a} d="M12 22C6.5 16 4.5 10 7 5c3.5-1.5 9 .5 11 6-2 4-5 8-6 11z"/><path {...a} d="M12 22c-1.5-4-1.5-8 0-12"/></svg>,
    tag:      <svg width={sz} height={sz} viewBox={v}><path {...a} d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><circle cx="7" cy="7" r="1.2" fill={col}/></svg>,
    cal:      <svg width={sz} height={sz} viewBox={v}><rect {...a} x="3" y="4" width="18" height="18" rx="2"/><path {...a} d="M16 2v4M8 2v4M3 10h18"/></svg>,
    cart:     <svg width={sz} height={sz} viewBox={v}><path {...a} d="M9 22a1 1 0 100-2 1 1 0 000 2zM20 22a1 1 0 100-2 1 1 0 000 2z"/><path {...a} d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>,
    dots:     <svg width={sz} height={sz} viewBox={v}><circle cx="12" cy="5" r="1.2" fill={col}/><circle cx="12" cy="12" r="1.2" fill={col}/><circle cx="12" cy="19" r="1.2" fill={col}/></svg>,
    gear:     <svg width={sz} height={sz} viewBox={v}><circle {...a} cx="12" cy="12" r="3"/><path {...a} d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
    check:    <svg width={sz} height={sz} viewBox={v}><polyline {...a} points="20 6 9 17 4 12"/></svg>,
    x:        <svg width={sz} height={sz} viewBox={v}><line {...a} x1="18" y1="6" x2="6" y2="18"/><line {...a} x1="6" y1="6" x2="18" y2="18"/></svg>,
    warn:     <svg width={sz} height={sz} viewBox={v}><path {...a} d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line {...a} x1="12" y1="9" x2="12" y2="13"/><line {...a} x1="12" y1="17" x2="12.01" y2="17"/></svg>,
    search:   <svg width={sz} height={sz} viewBox={v}><circle {...a} cx="11" cy="11" r="8"/><line {...a} x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    camera:   <svg width={sz} height={sz} viewBox={v}><path {...a} d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle {...a} cx="12" cy="13" r="4"/></svg>,
    plus:     <svg width={sz} height={sz} viewBox={v}><line {...a} x1="12" y1="5" x2="12" y2="19"/><line {...a} x1="5" y1="12" x2="19" y2="12"/></svg>,
    trash:    <svg width={sz} height={sz} viewBox={v}><polyline {...a} points="3 6 5 6 21 6"/><path {...a} d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path {...a} d="M10 11v6M14 11v6M9 6V4h6v2"/></svg>,
    doctor:   <svg width={sz} height={sz} viewBox={v}><path {...a} d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle {...a} cx="12" cy="7" r="4"/></svg>,
    child:    <svg width={sz} height={sz} viewBox={v}><circle {...a} cx="12" cy="8" r="4"/><path {...a} d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/><path {...a} d="M9 12l1.5 4 1.5-2 1.5 2 1.5-4"/></svg>,
    eye:      <svg width={sz} height={sz} viewBox={v}><path {...a} d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle {...a} cx="12" cy="12" r="3"/></svg>,
    eyeoff:   <svg width={sz} height={sz} viewBox={v}><path {...a} d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path {...a} d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line {...a} x1="1" y1="1" x2="23" y2="23"/></svg>,
    arrow:    <svg width={sz} height={sz} viewBox={v}><line {...a} x1="5" y1="12" x2="19" y2="12"/><polyline {...a} points="12 5 19 12 12 19"/></svg>,
    bottle:   <svg width={sz} height={sz} viewBox={v}><path {...a} d="M8 2h8M9 2v3.5C6.5 7 5 9.5 5 12v8a2 2 0 002 2h10a2 2 0 002-2v-8c0-2.5-1.5-5-4-6.5V2"/><path {...a} d="M5 14h14"/></svg>,
    link:     <svg width={sz} height={sz} viewBox={v}><path {...a} d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path {...a} d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>,
    chart:    <svg width={sz} height={sz} viewBox={v}><line {...a} x1="18" y1="20" x2="18" y2="10"/><line {...a} x1="12" y1="20" x2="12" y2="4"/><line {...a} x1="6" y1="20" x2="6" y2="14"/></svg>,
    download: <svg width={sz} height={sz} viewBox={v}><path {...a} d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline {...a} points="7 10 12 15 17 10"/><line {...a} x1="12" y1="15" x2="12" y2="3"/></svg>,
    copy:     <svg width={sz} height={sz} viewBox={v}><rect {...a} x="9" y="9" width="13" height="13" rx="2"/><path {...a} d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>,
  };
  return icons[n] || null;
};

/* ─── Data ──────────────────────────────────────────────── */
const DB = {
  leite: { label: "Leite de Vaca", derivatives: [
    { name: "Leite líquido e em pó", detail: "integral, desnatado, semidesnatado", risk: "direct" },
    { name: "Queijo", detail: "mussarela, prato, cottage, ricota, requeijão", risk: "direct" },
    { name: "Cream cheese e requeijão", detail: "contêm proteína do leite", risk: "direct" },
    { name: "Manteiga e ghee", detail: "incluindo margarina com soro de leite", risk: "direct" },
    { name: "Iogurte", detail: "incluindo versões sem lactose", risk: "direct" },
    { name: "Leite condensado e doce de leite", detail: "muito presente em doces", risk: "direct" },
    { name: "Creme de leite e chantilly", detail: "em receitas e embalagens", risk: "direct" },
    { name: "Sorvete e gelato", detail: "quase todos contêm leite", risk: "direct" },
    { name: "Chocolate ao leite e branco", detail: "preferir cacau puro acima de 70%", risk: "direct" },
    { name: "Achocolatado", detail: "Nescau, Toddy e similares", risk: "direct" },
    { name: "Whey protein", detail: "derivado do soro do leite", risk: "direct" },
    { name: "Molho branco e quatro queijos", detail: "base de leite e queijo", risk: "direct" },
    { name: "Pão de forma industrial", detail: "frequentemente leva leite em pó", risk: "direct" },
    { name: "Biscoito e bolacha", detail: "a maioria leva leite em pó", risk: "direct" },
    { name: "Bolo e mistura para bolo", detail: "quase sempre leva leite ou manteiga", risk: "direct" },
    { name: "Pizza", detail: "massa e recheio com queijo", risk: "direct" },
    { name: "Pão francês, brioche, hot dog", detail: "podem levar leite — verificar rótulo", risk: "trace" },
    { name: "Margarina", detail: "muitas contêm soro de leite", risk: "trace" },
    { name: "Temperos prontos em pó", detail: "Knorr, Sazon — podem conter leite em pó", risk: "trace" },
    { name: "Salgadinhos sabor queijo", detail: "requeijão, cheddar e similares", risk: "direct" },
  ], labelTerms: [
    { term: "Caseína", level: "danger" }, { term: "Lactoalbumina", level: "danger" },
    { term: "Soro de leite", level: "danger" }, { term: "Lactose", level: "danger" },
    { term: "Ghee", level: "danger" }, { term: "Leite em pó", level: "danger" },
    { term: "Contém traços de leite", level: "warning" }, { term: "Pode conter leite", level: "warning" },
  ]},
  ovo: { label: "Ovo", derivatives: [
    { name: "Maionese", detail: "contém gema de ovo", risk: "direct" },
    { name: "Massas frescas", detail: "macarrão fresco, nhoque — geralmente levam ovo", risk: "direct" },
    { name: "Bolo, biscoito e doces", detail: "quase sempre levam ovo", risk: "direct" },
    { name: "Sorvete e mousses", detail: "muitos levam ovo ou clara", risk: "direct" },
    { name: "Tempurá e empanados", detail: "a massa leva ovo", risk: "direct" },
    { name: "Pão artesanal", detail: "muitas receitas levam ovo", risk: "direct" },
    { name: "Pão de forma industrial", detail: "pode conter ovo — verificar", risk: "trace" },
    { name: "Molho inglês", detail: "pode conter ovo", risk: "trace" },
  ], labelTerms: [
    { term: "Albumina", level: "danger" }, { term: "Lecitina de ovo", level: "danger" },
    { term: "Ovomucina", level: "danger" }, { term: "Lisozima", level: "danger" },
    { term: "Contém traços de ovo", level: "warning" },
  ]},
  soja: { label: "Soja", derivatives: [
    { name: "Tofu", detail: "proteína de soja coagulada", risk: "direct" },
    { name: "Shoyu e missô", detail: "molho e pasta de soja fermentada", risk: "direct" },
    { name: "Leite de soja", detail: "e iogurte de soja", risk: "direct" },
    { name: "Proteína texturizada (PTS)", detail: "carne de soja", risk: "direct" },
    { name: "Edamame e tempeh", detail: "soja verde e fermentada", risk: "direct" },
    { name: "Margarina", detail: "geralmente tem lecitina de soja", risk: "direct" },
    { name: "Pão industrializado", detail: "frequentemente tem lecitina de soja", risk: "trace" },
    { name: "Chocolate", detail: "lecitina de soja é emulsificante comum", risk: "trace" },
  ], labelTerms: [
    { term: "Proteína de soja", level: "danger" }, { term: "Extrato de soja", level: "danger" },
    { term: "Lecitina de soja", level: "warning" }, { term: "Óleo de soja", level: "warning" },
    { term: "Contém traços de soja", level: "warning" },
  ]},
  gluten: { label: "Glúten", derivatives: [
    { name: "Pão (todos os tipos)", detail: "francês, forma, hot dog, brioche, ciabatta", risk: "direct" },
    { name: "Macarrão e massas", detail: "espaguete, penne, lasanha", risk: "direct" },
    { name: "Farinha de trigo", detail: "e farinha de centeio, cevada, espelta", risk: "direct" },
    { name: "Biscoito e bolacha", detail: "Maria, Maisena, cream cracker, wafer", risk: "direct" },
    { name: "Bolo e mistura para bolo", detail: "base de farinha de trigo", risk: "direct" },
    { name: "Pizza", detail: "massa de trigo", risk: "direct" },
    { name: "Cerveja", detail: "feita de cevada malteada", risk: "direct" },
    { name: "Shoyu e molho inglês", detail: "geralmente feitos com trigo", risk: "direct" },
    { name: "Aveia", detail: "pode ter contaminação cruzada com trigo", risk: "trace" },
    { name: "Embutidos", detail: "salame, mortadela — trigo como ligante", risk: "trace" },
    { name: "Batata frita congelada", detail: "pode ter revestimento de trigo", risk: "trace" },
  ], labelTerms: [
    { term: "Trigo", level: "danger" }, { term: "Centeio", level: "danger" },
    { term: "Cevada", level: "danger" }, { term: "Glúten", level: "danger" },
    { term: "Amido de trigo", level: "danger" }, { term: "Aveia", level: "warning" },
    { term: "Contém traços de glúten", level: "warning" },
  ]},
  amendoim: { label: "Amendoim", derivatives: [
    { name: "Amendoim torrado e salgado", detail: "petisco direto", risk: "direct" },
    { name: "Pasta e manteiga de amendoim", detail: "e farinha de amendoim", risk: "direct" },
    { name: "Paçoca e pé de moleque", detail: "doces típicos brasileiros", risk: "direct" },
    { name: "Chocolates e barras de cereal", detail: "amendoim é ingrediente comum", risk: "direct" },
    { name: "Molho satay", detail: "base de amendoim na culinária asiática", risk: "direct" },
    { name: "Sorvete e sundae", detail: "risco de contaminação cruzada", risk: "trace" },
  ], labelTerms: [
    { term: "Amendoim", level: "danger" }, { term: "Arachis hypogaea", level: "danger" },
    { term: "Óleo de amendoim", level: "danger" }, { term: "Contém traços de amendoim", level: "warning" },
  ]},
  frutos_do_mar: { label: "Frutos do Mar", derivatives: [
    { name: "Camarão, lagosta, caranguejo", detail: "crustáceos em geral", risk: "direct" },
    { name: "Mariscos, ostras, mexilhão", detail: "moluscos em geral", risk: "direct" },
    { name: "Surimi e kani", detail: "imitação de caranguejo", risk: "direct" },
    { name: "Caldo de frutos do mar", detail: "em sopas e molhos prontos", risk: "direct" },
    { name: "Sopas e caldos industriais", detail: "verificar extrato de crustáceos", risk: "trace" },
  ], labelTerms: [
    { term: "Crustáceos", level: "danger" }, { term: "Moluscos", level: "danger" },
    { term: "Extrato de camarão", level: "danger" }, { term: "Contém traços de frutos do mar", level: "warning" },
  ]},
  peixe: { label: "Peixe", derivatives: [
    { name: "Atum, sardinha, salmão enlatados", detail: "e qualquer peixe enlatado", risk: "direct" },
    { name: "Anchovas e molho de peixe", detail: "usado em culinária oriental e italiana", risk: "direct" },
    { name: "Gelatina de peixe", detail: "em suplementos e sobremesas", risk: "direct" },
    { name: "Molho inglês", detail: "contém anchovas", risk: "direct" },
    { name: "Caldos industriais", detail: "podem conter extrato de peixe", risk: "trace" },
  ], labelTerms: [
    { term: "Extrato de peixe", level: "danger" }, { term: "Gelatina de peixe", level: "danger" },
    { term: "Anchovas", level: "danger" }, { term: "Contém traços de peixe", level: "warning" },
  ]},
  carne_vermelha: { label: "Carne Vermelha", derivatives: [
    { name: "Carne bovina", detail: "todos os cortes: picanha, alcatra, patinho", risk: "direct" },
    { name: "Hambúrguer e almôndega", detail: "e carnes processadas", risk: "direct" },
    { name: "Embutidos", detail: "salame, presunto, linguiça, mortadela", risk: "direct" },
    { name: "Caldo e extrato de carne", detail: "em sopas, temperos e molhos", risk: "direct" },
    { name: "Gelatina bovina", detail: "em sobremesas e gelatinas coloridas", risk: "direct" },
    { name: "Caldos em cubo", detail: "Knorr, Maggi sabor carne", risk: "direct" },
    { name: "Temperos prontos em pó", detail: "Sazon carne, Arisco — verificar", risk: "trace" },
  ], labelTerms: [
    { term: "Extrato de carne bovina", level: "danger" }, { term: "Proteína bovina", level: "danger" },
    { term: "Gelatina bovina", level: "danger" }, { term: "Hidrolisado de carne", level: "danger" },
    { term: "Contém traços de carne", level: "warning" },
  ]},
  nozes: { label: "Nozes e Castanhas", derivatives: [
    { name: "Nozes, castanha do Pará e caju", detail: "e castanhas variadas", risk: "direct" },
    { name: "Amêndoa e leite de amêndoa", detail: "e farinha de amêndoa", risk: "direct" },
    { name: "Avelã e produtos com avelã", detail: "Nutella e similares", risk: "direct" },
    { name: "Pistache e macadâmia", detail: "e nozes variadas", risk: "direct" },
    { name: "Granola e muesli", detail: "frequentemente têm castanhas", risk: "direct" },
    { name: "Chocolates", detail: "risco alto de contaminação cruzada", risk: "trace" },
    { name: "Barras de cereal", detail: "muitas contêm nozes ou traços", risk: "trace" },
  ], labelTerms: [
    { term: "Nozes", level: "danger" }, { term: "Amêndoas", level: "danger" },
    { term: "Avelã", level: "danger" }, { term: "Castanha", level: "danger" },
    { term: "Contém oleaginosas", level: "danger" }, { term: "Traços de nozes", level: "warning" },
  ]},
};

const SYMPTOMS = ["Sangue nas fezes", "Vômito", "Urticária", "Choro intenso", "Recusa alimentar", "Gases excessivos", "Inchaço abdominal", "Boa reação"];

const TIPS = [
  { title: "Dieta de exclusão durante a amamentação", body: "Se você amamenta, é necessário excluir da sua alimentação tudo que o bebê é alérgico. Os sintomas melhoram gradualmente em 2 a 4 semanas após a exclusão completa." },
  { title: "Fórmulas extensamente hidrolisadas", body: "São a primeira escolha médica para APLV. Nutramigen, Aptamil Pepti e Nan HA são exemplos disponíveis no Brasil. Sempre com prescrição médica." },
  { title: "Direito à cobertura pelo plano de saúde", body: "O plano é obrigado a cobrir a fórmula prescrita pelo médico. Em caso de negativa, acione a ANS pelo telefone 0800 701 9656." },
  { title: "Introdução alimentar segura", body: "Introduza um alimento novo por vez, aguardando 3 dias entre cada introdução. Registre tudo no diário para identificar possíveis reações com precisão." },
  { title: "Comunicação com escola e creche", body: "Leve um documento médico com o diagnóstico e a lista de restrições alimentares. A instituição é obrigada por lei a adaptar a alimentação da criança." },
  { title: "Atenção à contaminação cruzada", body: "'Sem lactose' não significa ausência de proteína do leite. Sempre leia a lista completa de ingredientes — não apenas os alertas destacados na embalagem." },
];

const RECIPES = [
  { name: "Papinha de batata-doce com frango", time: "20 min", age: "6+ meses", allergens: [], ingredients: ["1 batata-doce média", "50 g de frango cozido", "1 colher de azeite"], steps: "Cozinhe a batata-doce e o frango. Amasse juntos com azeite e um pouco da água do cozimento até obter textura adequada à idade." },
  { name: "Mingau de arroz com banana", time: "15 min", age: "6+ meses", allergens: [], ingredients: ["3 colheres de farinha de arroz", "1 banana madura", "200 ml de leite de coco"], steps: "Misture a farinha com o leite de coco e leve ao fogo médio, mexendo até engrossar. Amasse a banana e incorpore." },
  { name: "Purê de abóbora", time: "25 min", age: "6+ meses", allergens: [], ingredients: ["200 g de abóbora", "1 colher de azeite", "Sal em quantidade mínima"], steps: "Cozinhe a abóbora até ficar bem macia. Amasse com azeite. Simples, nutritivo e bem tolerado." },
  { name: "Vitamina de manga com coco", time: "5 min", age: "10+ meses", allergens: [], ingredients: ["1 manga madura", "100 ml de leite de coco"], steps: "Bata os dois ingredientes no liquidificador. Sirva fresco." },
  { name: "Biscoito de aveia e banana", time: "25 min", age: "12+ meses", allergens: ["gluten"], ingredients: ["1 xícara de aveia", "2 bananas maduras", "Canela a gosto"], steps: "Amasse as bananas, misture a aveia e a canela. Modele pequenos biscoitos e asse a 180°C por 15 minutos." },
  { name: "Omelete de legumes", time: "15 min", age: "8+ meses", allergens: ["ovo"], ingredients: ["2 ovos", "1/4 de abobrinha ralada", "1/4 de cenoura ralada", "Azeite"], steps: "Bata os ovos, incorpore os legumes ralados. Cozinhe em frigideira antiaderente com azeite em fogo baixo." },
];

const FORMULAS = [
  { name: "Nutramigen", type: "Extensamente hidrolisada", brand: "Reckitt / Mead Johnson" },
  { name: "Aptamil Pepti", type: "Extensamente hidrolisada", brand: "Danone" },
  { name: "Nan HA", type: "Parcialmente hidrolisada", brand: "Nestlé" },
  { name: "Neocate", type: "Aminoácidos", brand: "Nutricia" },
  { name: "Alfamino", type: "Aminoácidos", brand: "Nestlé" },
  { name: "Puramino", type: "Aminoácidos", brand: "Reckitt" },
  { name: "Pregomin Pepti", type: "Extensamente hidrolisada", brand: "Danone" },
];

/* ─── Helpers ────────────────────────────────────────────── */
function load(k, fb) { try { return JSON.parse(localStorage.getItem(k)) ?? fb; } catch { return fb; } }
function hash(s) { let h = 0; for (let i = 0; i < s.length; i++) { h = ((h << 5) - h) + s.charCodeAt(i); h |= 0; } return h.toString(36); }
async function askClaude(messages, sys) {
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, system: sys || "Você é especialista em alergias alimentares infantis no Brasil. Responda em português.", messages }),
    });
    return (await r.json()).content?.[0]?.text || "";
  } catch { return ""; }
}

/* ─── Shared UI primitives ──────────────────────────────── */
function Pill({ children, color = T.moss, bg = T.sand }) {
  return <span style={{ fontFamily: ff.sans, fontSize: 10, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color, background: bg, borderRadius: 20, padding: "3px 10px", display: "inline-block" }}>{children}</span>;
}

function Card({ children, style }) {
  return <div style={{ background: T.white, borderRadius: 16, padding: "16px", border: `1px solid ${T.sand}`, ...style }}>{children}</div>;
}

function Label({ children }) {
  return <div style={{ fontFamily: ff.sans, fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.stone, marginBottom: 6 }}>{children}</div>;
}

function Input({ label, ...props }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <Label>{label}</Label>}
      <input {...props} style={{ width: "100%", padding: "11px 14px", borderRadius: 10, border: `1.5px solid ${T.sand}`, fontSize: 14, fontFamily: ff.sans, color: T.ink, background: T.white, outline: "none", boxSizing: "border-box", ...props.style }} />
    </div>
  );
}

function Btn({ children, variant = "primary", onClick, disabled, style }) {
  const base = { fontFamily: ff.sans, fontWeight: 600, fontSize: 14, cursor: disabled ? "not-allowed" : "pointer", border: "none", borderRadius: 12, padding: "13px 0", width: "100%", transition: "opacity 0.15s", opacity: disabled ? 0.5 : 1, letterSpacing: "0.01em" };
  const styles = {
    primary: { ...base, background: T.moss, color: T.white },
    ghost: { ...base, background: "transparent", color: T.moss, border: `1.5px solid ${T.stone}` },
    danger: { ...base, background: T.terra, color: T.white },
  };
  return <button onClick={onClick} disabled={disabled} style={{ ...styles[variant], ...style }}>{children}</button>;
}

/* ─── AI Result Card ─────────────────────────────────────── */
function AICard({ r }) {
  const ok = r.safe === true, warn = r.risk === "trace", bad = r.safe === false;
  const accent = ok ? T.moss : warn ? T.warn : bad ? T.terra : T.stone;
  const bg = ok ? "#EEF5F0" : warn ? "#FBF5EC" : bad ? "#FAF0EC" : T.sand;
  return (
    <div style={{ background: bg, borderRadius: 14, padding: 16, borderLeft: `3px solid ${accent}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
        <Ic n={ok ? "check" : "warn"} sz={16} col={accent} />
        <span style={{ fontFamily: ff.sans, fontWeight: 700, fontSize: 13, color: accent, letterSpacing: "0.05em", textTransform: "uppercase" }}>
          {ok ? "Seguro" : warn ? "Atenção — Possível traço" : bad ? "Evitar" : "Verificar"}
        </span>
      </div>
      <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.ink, lineHeight: 1.65, margin: 0 }}>{r.explanation}</p>
      {r.contains?.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 10 }}>
          {r.contains.map((x, i) => <Pill key={i} color={T.terra} bg="#FAF0EC">{x}</Pill>)}
        </div>
      )}
      {r.ingredients_found?.length > 0 && (
        <p style={{ fontFamily: ff.sans, fontSize: 11, color: T.muted, marginTop: 8, marginBottom: 0 }}>
          Ingredientes relevantes: {r.ingredients_found.join(", ")}
        </p>
      )}
      {r.tip && <p style={{ fontFamily: ff.sans, fontSize: 12, color: T.muted, fontStyle: "italic", marginTop: 8, marginBottom: 0 }}>{r.tip}</p>}
    </div>
  );
}

/* ─── Label Tab ──────────────────────────────────────────── */
function LabelTab({ allergies, activeLabels }) {
  const [mode, setMode] = useState("text");
  const [q, setQ] = useState("");
  const [res, setRes] = useState(null);
  const [loading, setLoading] = useState(false);
  const [img64, setImg64] = useState(null);
  const [preview, setPreview] = useState(null);

  const names = allergies.map(id => DB[id]?.label || id).join(", ") || "não especificado";
  const sys = `Você é especialista em alergias alimentares infantis no Brasil. Bebê alérgico a: ${names}. Responda SOMENTE JSON sem markdown: {"safe":true/false,"risk":"none"|"direct"|"trace"|"unknown","explanation":"string","contains":[],"ingredients_found":[],"tip":""}`;
  const parse = t => { try { return JSON.parse(t.replace(/```json|```/g, "").trim()); } catch { return { safe: null, risk: "unknown", explanation: t, contains: [] }; } };

  const search = async () => {
    if (!q.trim()) return;
    setLoading(true); setRes(null);
    const t = await askClaude([{ role: "user", content: `"${q}" é seguro para bebê alérgico a: ${names}?` }], sys);
    setRes(parse(t)); setLoading(false);
  };

  const analyze = async () => {
    if (!img64) return;
    setLoading(true); setRes(null);
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, system: sys, messages: [{ role: "user", content: [{ type: "image", source: { type: "base64", media_type: "image/jpeg", data: img64 } }, { type: "text", text: `Analise este rótulo. Bebê alérgico a: ${names}. Este produto é seguro?` }] }] }),
      });
      setRes(parse((await r.json()).content?.[0]?.text || ""));
    } catch { setRes({ safe: null, risk: "unknown", explanation: "Erro ao analisar a imagem.", contains: [] }); }
    setLoading(false);
  };

  const onFile = e => {
    const f = e.target.files?.[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = ev => { setPreview(ev.target.result); setImg64(ev.target.result.split(",")[1]); };
    rd.readAsDataURL(f);
  };

  return (
    <div style={{ padding: "20px 16px" }}>
      <h2 style={{ fontFamily: ff.serif, fontSize: 22, color: T.forest, margin: "0 0 4px" }}>Leitura de Rótulo</h2>
      <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.muted, margin: "0 0 20px" }}>Busque qualquer ingrediente ou fotografe o rótulo</p>

      <div style={{ display: "flex", background: T.sand, borderRadius: 10, padding: 3, marginBottom: 20 }}>
        {[["text", "Buscar ingrediente"], ["photo", "Analisar foto"]].map(([m, l]) => (
          <button key={m} onClick={() => { setMode(m); setRes(null); setImg64(null); setPreview(null); setQ(""); }} style={{ flex: 1, padding: "9px 0", borderRadius: 8, border: "none", background: mode === m ? T.white : "transparent", color: mode === m ? T.forest : T.muted, fontWeight: mode === m ? 700 : 500, fontSize: 13, cursor: "pointer", fontFamily: ff.sans, boxShadow: mode === m ? "0 1px 4px rgba(0,0,0,0.1)" : "none", transition: "all 0.2s" }}>{l}</button>
        ))}
      </div>

      {mode === "text" && (
        <div>
          <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.muted, marginBottom: 12 }}>Digite qualquer ingrediente ou produto e a IA analisa se é seguro.</p>
          <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            <input placeholder="Ex: lecitina de girassol, pão integral…" value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === "Enter" && search()} style={{ flex: 1, padding: "11px 14px", borderRadius: 10, border: `1.5px solid ${T.sand}`, fontSize: 13, fontFamily: ff.sans, outline: "none" }} />
            <button onClick={search} disabled={loading} style={{ background: T.moss, color: T.white, border: "none", borderRadius: 10, padding: "0 18px", fontWeight: 600, cursor: "pointer", fontFamily: ff.sans, opacity: loading ? 0.6 : 1, display: "flex", alignItems: "center", gap: 6 }}>
              <Ic n="search" sz={15} col={T.white} sw={2} />
            </button>
          </div>
          {loading && <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.muted, textAlign: "center", padding: "20px 0" }}>Analisando ingrediente…</p>}
          {res && <AICard r={res} />}
          {!res && !loading && activeLabels.length > 0 && (
            <div style={{ marginTop: 24 }}>
              <Label>Termos das alergias cadastradas</Label>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {activeLabels.map((l, i) => (
                  <div key={i} style={{ background: T.white, borderRadius: 12, padding: "12px 14px", border: `1px solid ${T.sand}`, borderLeft: `3px solid ${l.level === "danger" ? T.terra : T.warn}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: ff.sans, fontSize: 13, fontWeight: 600, color: T.ink }}>{l.term}</span>
                    <Pill color={l.level === "danger" ? T.terra : T.warn} bg={l.level === "danger" ? "#FAF0EC" : "#FBF5EC"}>{l.level === "danger" ? "Evitar" : "Atenção"}</Pill>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {mode === "photo" && (
        <div>
          <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.muted, marginBottom: 16 }}>Fotografe o rótulo do produto e a IA identifica os ingredientes e avisa sobre riscos.</p>
          {!preview ? (
            <label style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: T.white, border: `2px dashed ${T.stone}`, borderRadius: 16, padding: "44px 20px", cursor: "pointer", gap: 10 }}>
              <input type="file" accept="image/*" capture="environment" onChange={onFile} style={{ display: "none" }} />
              <Ic n="camera" sz={32} col={T.stone} />
              <span style={{ fontFamily: ff.sans, fontSize: 14, fontWeight: 600, color: T.muted }}>Fotografar rótulo</span>
              <span style={{ fontFamily: ff.sans, fontSize: 12, color: T.stone }}>Ou escolher da galeria</span>
            </label>
          ) : (
            <div>
              <img src={preview} alt="rótulo" style={{ width: "100%", borderRadius: 12, marginBottom: 12, maxHeight: 220, objectFit: "cover" }} />
              <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
                <Btn variant="ghost" onClick={() => { setPreview(null); setImg64(null); setRes(null); }} style={{ flex: 1 }}>Trocar foto</Btn>
                <Btn onClick={analyze} disabled={loading} style={{ flex: 2 }}>{loading ? "Analisando…" : "Analisar rótulo"}</Btn>
              </div>
              {loading && <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.muted, textAlign: "center" }}>Lendo ingredientes do rótulo…</p>}
              {res && <AICard r={res} />}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ─── Onde Comprar Tab ──────────────────────────────────── */
function OndeTab() {
  const [sec, setSec] = useState("formula");
  const [q, setQ] = useState("");
  const [res, setRes] = useState(null);
  const [loading, setLoading] = useState(false);

  const FSITES = [
    { name: "Droga Raia", url: "https://www.drogaraia.com.br/search?q=formula+hipoalergenica", note: "Promoções frequentes em fórmulas" },
    { name: "Drogasil", url: "https://www.drogasil.com.br/search?q=formula+infantil+hipoalergenica", note: "Programa de fidelidade com desconto" },
    { name: "Ultrafarma", url: "https://www.ultrafarma.com.br/busca?q=formula+hipoalergenica", note: "Preços competitivos" },
    { name: "Mercado Livre", url: "https://lista.mercadolivre.com.br/formula-hipoalergenica-bebe", note: "Compare preços de vários vendedores" },
    { name: "Amazon Brasil", url: "https://www.amazon.com.br/s?k=formula+infantil+hipoalergenica", note: "Entrega rápida com Prime" },
    { name: "Shopee", url: "https://shopee.com.br/search?keyword=formula+hipoalergenica", note: "Cupons e descontos frequentes" },
    { name: "Panvel", url: "https://www.panvel.com/panvel/busca.do?q=formula+hipoalergenica", note: "Boa variedade de fórmulas especiais" },
  ];

  const ASITES = [
    { name: "Mundo Verde", url: "https://www.mundoverde.com.br", note: "Alimentos naturais e sem alérgenos" },
    { name: "Natue", url: "https://www.natue.com.br/sem-gluten.html", note: "Especializada em alimentação saudável" },
    { name: "Amazon — sem glúten e leite", url: "https://www.amazon.com.br/s?k=alimento+sem+gluten+sem+leite", note: "Ampla variedade de produtos especiais" },
    { name: "Eat Clean", url: "https://www.eatclean.com.br", note: "Alimentos funcionais e especiais" },
    { name: "Mercado Livre", url: "https://lista.mercadolivre.com.br/alimento-sem-leite-sem-gluten-bebe", note: "Vários fornecedores especializados" },
  ];

  const searchFormula = async () => {
    if (!q.trim()) return;
    setLoading(true); setRes(null);
    const t = await askClaude([{ role: "user", content: `Informações sobre a fórmula infantil "${q}" no Brasil: tipo, indicação clínica, faixa de preço em reais (2024-2025), dicas para obter pelo plano de saúde.` }], "Especialista em nutrição pediátrica e fórmulas infantis no Brasil. Resposta direta e útil para mães.");
    setRes(t); setLoading(false);
  };

  const SiteRow = ({ s }) => (
    <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: T.white, borderRadius: 12, padding: "14px 16px", border: `1px solid ${T.sand}`, textDecoration: "none", marginBottom: 8 }}>
      <div>
        <div style={{ fontFamily: ff.sans, fontSize: 14, fontWeight: 600, color: T.ink }}>{s.name}</div>
        <div style={{ fontFamily: ff.sans, fontSize: 12, color: T.muted, marginTop: 2 }}>{s.note}</div>
      </div>
      <Ic n="arrow" sz={16} col={T.stone} />
    </a>
  );

  return (
    <div style={{ padding: "20px 16px" }}>
      <h2 style={{ fontFamily: ff.serif, fontSize: 22, color: T.forest, margin: "0 0 4px" }}>Onde Comprar</h2>
      <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.muted, margin: "0 0 20px" }}>Fórmulas e alimentos seguros</p>

      <div style={{ display: "flex", gap: 6, marginBottom: 20, overflowX: "auto", paddingBottom: 2 }}>
        {[["formula", "Fórmula"], ["alimentos", "Alimentos"], ["pesquisar", "Pesquisar"]].map(([id, l]) => (
          <button key={id} onClick={() => setSec(id)} style={{ padding: "8px 16px", borderRadius: 20, border: `1.5px solid ${sec === id ? T.moss : T.sand}`, background: sec === id ? T.moss : T.white, color: sec === id ? T.white : T.muted, fontWeight: 600, fontSize: 12, cursor: "pointer", fontFamily: ff.sans, whiteSpace: "nowrap" }}>{l}</button>
        ))}
      </div>

      {sec === "formula" && (
        <div>
          <div style={{ background: "#EEF5F0", borderRadius: 12, padding: "12px 16px", fontSize: 12, fontFamily: ff.sans, color: T.moss, marginBottom: 20, lineHeight: 1.6 }}>
            O plano de saúde é obrigado a cobrir a fórmula prescrita. Em caso de negativa, acione a ANS: <strong>0800 701 9656</strong>
          </div>
          {FSITES.map((s, i) => <SiteRow key={i} s={s} />)}
        </div>
      )}

      {sec === "alimentos" && (
        <div>
          <div style={{ background: "#FBF5EC", borderRadius: 12, padding: "12px 16px", fontSize: 12, fontFamily: ff.sans, color: T.warn, marginBottom: 20, lineHeight: 1.6 }}>
            Sempre use a aba Rótulo para confirmar os ingredientes, mesmo em lojas especializadas.
          </div>
          {ASITES.map((s, i) => <SiteRow key={i} s={s} />)}
        </div>
      )}

      {sec === "pesquisar" && (
        <div>
          <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.muted, marginBottom: 14 }}>Pesquise uma fórmula e receba informações detalhadas.</p>
          <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            <input placeholder="Ex: Neocate, Nutramigen, Alfamino…" value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === "Enter" && searchFormula()} style={{ flex: 1, padding: "11px 14px", borderRadius: 10, border: `1.5px solid ${T.sand}`, fontSize: 13, fontFamily: ff.sans, outline: "none" }} />
            <button onClick={searchFormula} disabled={loading} style={{ background: T.moss, color: T.white, border: "none", borderRadius: 10, padding: "0 18px", fontWeight: 600, cursor: "pointer", fontFamily: ff.sans, display: "flex", alignItems: "center" }}>
              <Ic n="search" sz={15} col={T.white} sw={2} />
            </button>
          </div>
          {loading && <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.muted, textAlign: "center", padding: "20px 0" }}>Buscando informações…</p>}
          {res && <Card><p style={{ fontFamily: ff.sans, fontSize: 13, color: T.ink, lineHeight: 1.7, whiteSpace: "pre-wrap", margin: 0 }}>{res}</p></Card>}
          {!res && !loading && (
            <div>
              <Label>Fórmulas comuns no Brasil</Label>
              {FORMULAS.map((f, i) => (
                <button key={i} onClick={() => setQ(f.name)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", background: T.white, borderRadius: 12, padding: "13px 16px", border: `1px solid ${T.sand}`, cursor: "pointer", fontFamily: ff.sans, marginBottom: 8, textAlign: "left" }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: T.ink }}>{f.name}</div>
                    <div style={{ fontSize: 12, color: T.muted, marginTop: 2 }}>{f.type} · {f.brand}</div>
                  </div>
                  <Ic n="arrow" sz={16} col={T.stone} />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}


/* ─── Relatorio Tab ─────────────────────────────────────── */
function RelatorioTab({ diary, child, allergies }) {
  const [sec, setSec] = useState("resumo");
  const [aiText, setAiText] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const allergenNames = allergies.map(id => DB[id]?.label || id).join(", ") || "não identificadas";

  // ── helpers ──
  const countSymptom = (s) => diary.filter(e => e.symptoms.includes(s)).length;
  const last30 = diary.filter(e => {
    const d = new Date(e.date), now = new Date();
    return (now - d) / 86400000 <= 30;
  });
  const symptomTotals = {};
  diary.forEach(e => e.symptoms.forEach(s => { symptomTotals[s] = (symptomTotals[s] || 0) + 1; }));
  const topSymptoms = Object.entries(symptomTotals).sort((a,b) => b[1]-a[1]).slice(0,5);
  const goodDays = diary.filter(e => e.symptoms.includes("Boa reação")).length;
  const badDays = diary.filter(e => e.symptoms.some(s => s !== "Boa reação")).length;

  // Build weekly data for mini chart (last 8 weeks)
  const weeklyData = [];
  for (let w = 7; w >= 0; w--) {
    const start = new Date(); start.setDate(start.getDate() - w*7 - 7);
    const end = new Date(); end.setDate(end.getDate() - w*7);
    const entries = diary.filter(e => { const d = new Date(e.date); return d >= start && d < end; });
    const reactions = entries.filter(e => e.symptoms.some(s => s !== "Boa reação")).length;
    const good = entries.filter(e => e.symptoms.includes("Boa reação")).length;
    weeklyData.push({ reactions, good, total: entries.length });
  }
  const maxWeek = Math.max(...weeklyData.map(w => w.reactions + w.good), 1);

  const buildResumo = () => {
    const lines = [];
    lines.push(`RELATÓRIO — ${child?.name || "Bebê"} (${child ? (()=>{
      const bd=new Date(child.birthDate),now=new Date();
      let y=now.getFullYear()-bd.getFullYear(),m=now.getMonth()-bd.getMonth(),d=now.getDate()-bd.getDate();
      if(d<0){m--;d+=new Date(now.getFullYear(),now.getMonth(),0).getDate();}
      if(m<0){y--;m+=12;}
      const tm=y*12+m;
      return tm<12?(d>0?`${tm} meses e ${d} dias`:`${tm} meses`):(m>0?`${y} anos e ${m} meses`:`${y} anos`);
    })() : ""})`);
    lines.push(`Gerado em: ${new Date().toLocaleDateString("pt-BR")}`);
    lines.push(`Sexo: ${child?.sex === "F" ? "Feminino" : "Masculino"}`);
    lines.push("");
    lines.push(`ALERGIAS CONFIRMADAS: ${allergenNames}`);
    lines.push("");
    lines.push(`HISTÓRICO — ${diary.length} registros no total`);
    lines.push(`Últimos 30 dias: ${last30.length} registros`);
    lines.push(`Dias com boa reação: ${goodDays}`);
    lines.push(`Dias com reação adversa: ${badDays}`);
    lines.push("");
    if (topSymptoms.length > 0) {
      lines.push("SINTOMAS MAIS FREQUENTES:");
      topSymptoms.forEach(([s, n]) => lines.push(`  - ${s}: ${n}x`));
      lines.push("");
    }
    lines.push("ÚLTIMOS 10 REGISTROS:");
    diary.slice(0,10).forEach(e => {
      lines.push(`  ${e.date}`);
      if (e.symptoms.length) lines.push(`    Sintomas: ${e.symptoms.join(", ")}`);
      if (e.foods) lines.push(`    Alimentação: ${e.foods}`);
      if (e.note) lines.push(`    Obs: ${e.note}`);
    });
    return lines.join("
");
  };

  const generateAI = async (type) => {
    if (!diary.length) { setAiText("Sem registros no diário para gerar recomendações."); return; }
    setLoading(true); setAiText("");
    const resumo = buildResumo();
    const prompts = {
      pediatra: `Com base neste diário de saúde de um bebê com alergia alimentar, escreva um resumo clínico objetivo e conciso para apresentar ao pediatra/alergologista. Inclua: resumo das alergias, padrão de sintomas, frequência de reações, tendências observadas e pontos de atenção. Máximo 300 palavras. Tom profissional.

${resumo}`,
      dieta: `Com base neste histórico de saúde de um bebê com alergias a ${allergenNames}, elabore recomendações práticas de dieta de exclusão para a mãe e para a introdução alimentar do bebê. Considere os sintomas registrados. Seja específico e prático. Máximo 400 palavras.

${resumo}`,
    };
    const text = await askClaude(
      [{ role: "user", content: prompts[type] }],
      "Você é nutricionista pediátrico especialista em alergias alimentares no Brasil. Responda em português, de forma clara e profissional."
    );
    setAiText(text);
    setLoading(false);
  };

  const exportTxt = () => {
    const text = buildResumo();
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `aplv-historico-${child?.name || "bebe"}-${new Date().toISOString().split("T")[0]}.txt`;
    a.click(); URL.revokeObjectURL(url);
  };

  const copyText = () => {
    navigator.clipboard.writeText(aiText).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  };

  const MiniBar = ({ value, max, color }) => (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
      <div style={{ height: 60, display: "flex", alignItems: "flex-end", width: "100%" }}>
        <div style={{ width: "100%", height: `${Math.max((value/max)*60, value > 0 ? 4 : 0)}px`, background: color, borderRadius: "3px 3px 0 0", transition: "height 0.3s" }} />
      </div>
    </div>
  );

  return (
    <div>
      <div style={{ padding: "20px 16px 0" }}>
        <h2 style={{ fontFamily: ff.serif, fontSize: 22, color: T.forest, margin: "0 0 4px" }}>Relatório de {child?.name}</h2>
        <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.muted, margin: "0 0 16px" }}>Análise, resumos e exportação do histórico</p>

        <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 4, marginBottom: 20 }}>
          {[["resumo","Visão geral"],["graficos","Gráficos"],["pediatra","Para o médico"],["dieta","Dieta"],["exportar","Exportar"]].map(([id,l]) => (
            <button key={id} onClick={() => { setSec(id); setAiText(""); }} style={{ padding: "8px 14px", borderRadius: 20, border: `1.5px solid ${sec===id ? T.moss : T.sand}`, background: sec===id ? T.moss : T.white, color: sec===id ? T.white : T.muted, fontWeight: 600, fontSize: 12, cursor: "pointer", fontFamily: ff.sans, whiteSpace: "nowrap", flexShrink: 0 }}>{l}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "0 16px 20px" }}>

        {/* VISÃO GERAL */}
        {sec === "resumo" && (
          <div>
            {diary.length === 0 ? (
              <div style={{ textAlign: "center", padding: "40px 20px", color: T.muted, fontFamily: ff.sans, fontSize: 14 }}>Sem registros no diário ainda.</div>
            ) : (
              <>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
                  {[
                    { label: "Total de registros", value: diary.length },
                    { label: "Últimos 30 dias", value: last30.length },
                    { label: "Dias com boa reação", value: goodDays },
                    { label: "Dias com reação", value: badDays },
                  ].map((s, i) => (
                    <div key={i} style={{ background: T.white, borderRadius: 14, padding: "14px 14px", border: `1px solid ${T.sand}` }}>
                      <p style={{ fontFamily: ff.sans, fontSize: 11, color: T.muted, margin: "0 0 6px", textTransform: "uppercase", letterSpacing: "0.08em" }}>{s.label}</p>
                      <p style={{ fontFamily: ff.serif, fontSize: 26, color: T.forest, margin: 0, fontWeight: 700 }}>{s.value}</p>
                    </div>
                  ))}
                </div>

                {topSymptoms.length > 0 && (
                  <div style={{ background: T.white, borderRadius: 14, padding: 16, border: `1px solid ${T.sand}`, marginBottom: 14 }}>
                    <p style={{ fontFamily: ff.sans, fontSize: 11, color: T.muted, margin: "0 0 12px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Sintomas mais frequentes</p>
                    {topSymptoms.map(([s, n], i) => (
                      <div key={i} style={{ marginBottom: 10 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                          <span style={{ fontFamily: ff.sans, fontSize: 13, color: T.ink }}>{s}</span>
                          <span style={{ fontFamily: ff.sans, fontSize: 12, color: T.muted }}>{n}x</span>
                        </div>
                        <div style={{ height: 6, background: T.sand, borderRadius: 3 }}>
                          <div style={{ height: "100%", width: `${(n / (topSymptoms[0][1] || 1)) * 100}%`, background: s === "Boa reação" ? T.moss : T.terra, borderRadius: 3 }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div style={{ background: T.white, borderRadius: 14, padding: 16, border: `1px solid ${T.sand}` }}>
                  <p style={{ fontFamily: ff.sans, fontSize: 11, color: T.muted, margin: "0 0 4px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Alergias cadastradas</p>
                  <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.ink, lineHeight: 1.6, margin: 0 }}>{allergenNames}</p>
                </div>
              </>
            )}
          </div>
        )}

        {/* GRÁFICOS */}
        {sec === "graficos" && (
          <div>
            {diary.length < 2 ? (
              <div style={{ textAlign: "center", padding: "40px 20px", color: T.muted, fontFamily: ff.sans, fontSize: 14 }}>Adicione mais registros no diário para ver os gráficos.</div>
            ) : (
              <>
                <div style={{ background: T.white, borderRadius: 14, padding: 16, border: `1px solid ${T.sand}`, marginBottom: 14 }}>
                  <p style={{ fontFamily: ff.sans, fontSize: 11, color: T.muted, margin: "0 0 16px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Reações por semana (últimas 8 semanas)</p>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 80, marginBottom: 8 }}>
                    {weeklyData.map((w, i) => (
                      <div key={i} style={{ flex: 1, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 2 }}>
                        {w.good > 0 && <div style={{ width: "100%", height: `${Math.max((w.good/maxWeek)*64, 4)}px`, background: T.moss, borderRadius: "3px 3px 0 0" }} />}
                        {w.reactions > 0 && <div style={{ width: "100%", height: `${Math.max((w.reactions/maxWeek)*64, 4)}px`, background: T.terra, borderRadius: w.good > 0 ? 0 : "3px 3px 0 0" }} />}
                        {w.total === 0 && <div style={{ width: "100%", height: 3, background: T.sand, borderRadius: 3 }} />}
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 14 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 5 }}><div style={{ width: 10, height: 10, borderRadius: 2, background: T.moss }} /><span style={{ fontFamily: ff.sans, fontSize: 11, color: T.muted }}>Boa reação</span></div>
                    <div style={{ display: "flex", alignItems: "center", gap: 5 }}><div style={{ width: 10, height: 10, borderRadius: 2, background: T.terra }} /><span style={{ fontFamily: ff.sans, fontSize: 11, color: T.muted }}>Reação adversa</span></div>
                  </div>
                </div>

                <div style={{ background: T.white, borderRadius: 14, padding: 16, border: `1px solid ${T.sand}`, marginBottom: 14 }}>
                  <p style={{ fontFamily: ff.sans, fontSize: 11, color: T.muted, margin: "0 0 14px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Distribuição de sintomas</p>
                  {topSymptoms.length === 0
                    ? <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.muted }}>Sem sintomas registrados.</p>
                    : topSymptoms.map(([s, n], i) => (
                      <div key={i} style={{ marginBottom: 10 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                          <span style={{ fontFamily: ff.sans, fontSize: 13, color: T.ink }}>{s}</span>
                          <span style={{ fontFamily: ff.sans, fontSize: 12, color: T.muted }}>{Math.round((n / diary.length) * 100)}% dos dias</span>
                        </div>
                        <div style={{ height: 8, background: T.sand, borderRadius: 4 }}>
                          <div style={{ height: "100%", width: `${(n / diary.length) * 100}%`, background: s === "Boa reação" ? T.moss : T.terra, borderRadius: 4, transition: "width 0.5s" }} />
                        </div>
                      </div>
                    ))
                  }
                </div>

                <div style={{ background: T.white, borderRadius: 14, padding: 16, border: `1px solid ${T.sand}` }}>
                  <p style={{ fontFamily: ff.sans, fontSize: 11, color: T.muted, margin: "0 0 12px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Tendência geral</p>
                  {(() => {
                    const half = Math.floor(diary.length / 2);
                    if (half < 2) return <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.muted }}>Poucos dados para tendência.</p>;
                    const recent = diary.slice(0, half).filter(e => e.symptoms.some(s => s !== "Boa reação")).length / half;
                    const older = diary.slice(half).filter(e => e.symptoms.some(s => s !== "Boa reação")).length / half;
                    const trend = recent < older ? "melhorando" : recent > older ? "piorando" : "estável";
                    const trendColor = trend === "melhorando" ? T.moss : trend === "piorando" ? T.terra : T.warn;
                    return (
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 44, height: 44, borderRadius: "50%", background: trendColor + "22", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Ic n={trend === "melhorando" ? "check" : "warn"} sz={20} col={trendColor} />
                        </div>
                        <div>
                          <p style={{ fontFamily: ff.sans, fontSize: 15, fontWeight: 600, color: trendColor, margin: "0 0 2px", textTransform: "capitalize" }}>{trend}</p>
                          <p style={{ fontFamily: ff.sans, fontSize: 12, color: T.muted, margin: 0 }}>
                            {trend === "melhorando" ? "Menos reações recentemente" : trend === "piorando" ? "Mais reações recentemente" : "Frequência estável"}
                          </p>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </>
            )}
          </div>
        )}

        {/* PARA O MÉDICO */}
        {sec === "pediatra" && (
          <div>
            <div style={{ background: "#EEF5F0", borderRadius: 12, padding: "12px 14px", fontSize: 12, fontFamily: ff.sans, color: T.moss, marginBottom: 16, lineHeight: 1.6 }}>
              A IA gera um resumo clínico com base no diário para você apresentar ao pediatra ou alergologista.
            </div>
            {!aiText && !loading && (
              <button onClick={() => generateAI("pediatra")} style={{ width: "100%", background: T.moss, color: T.white, border: "none", borderRadius: 12, padding: "14px 0", fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: ff.sans }}>
                Gerar resumo para o médico
              </button>
            )}
            {loading && <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.muted, textAlign: "center", padding: "24px 0" }}>Gerando resumo clínico…</p>}
            {aiText && (
              <div>
                <div style={{ background: T.white, borderRadius: 14, padding: 16, border: `1px solid ${T.sand}`, marginBottom: 12 }}>
                  <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.ink, lineHeight: 1.75, whiteSpace: "pre-wrap", margin: 0 }}>{aiText}</p>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={copyText} style={{ flex: 1, background: T.white, color: T.moss, border: `1.5px solid ${T.moss}`, borderRadius: 12, padding: "11px 0", fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: ff.sans, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                    <Ic n="copy" sz={15} col={T.moss} /> {copied ? "Copiado!" : "Copiar texto"}
                  </button>
                  <button onClick={() => generateAI("pediatra")} style={{ flex: 1, background: T.moss, color: T.white, border: "none", borderRadius: 12, padding: "11px 0", fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: ff.sans }}>
                    Gerar novamente
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* DIETA */}
        {sec === "dieta" && (
          <div>
            <div style={{ background: "#EEF5F0", borderRadius: 12, padding: "12px 14px", fontSize: 12, fontFamily: ff.sans, color: T.moss, marginBottom: 16, lineHeight: 1.6 }}>
              Recomendações de dieta de exclusão para a mãe e de introdução alimentar para o bebê, baseadas no histórico registrado.
            </div>
            {!aiText && !loading && (
              <button onClick={() => generateAI("dieta")} style={{ width: "100%", background: T.moss, color: T.white, border: "none", borderRadius: 12, padding: "14px 0", fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: ff.sans }}>
                Gerar recomendações de dieta
              </button>
            )}
            {loading && <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.muted, textAlign: "center", padding: "24px 0" }}>Analisando histórico e gerando recomendações…</p>}
            {aiText && (
              <div>
                <div style={{ background: T.white, borderRadius: 14, padding: 16, border: `1px solid ${T.sand}`, marginBottom: 12 }}>
                  <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.ink, lineHeight: 1.75, whiteSpace: "pre-wrap", margin: 0 }}>{aiText}</p>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={copyText} style={{ flex: 1, background: T.white, color: T.moss, border: `1.5px solid ${T.moss}`, borderRadius: 12, padding: "11px 0", fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: ff.sans, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                    <Ic n="copy" sz={15} col={T.moss} /> {copied ? "Copiado!" : "Copiar texto"}
                  </button>
                  <button onClick={() => generateAI("dieta")} style={{ flex: 1, background: T.moss, color: T.white, border: "none", borderRadius: 12, padding: "11px 0", fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: ff.sans }}>
                    Gerar novamente
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* EXPORTAR */}
        {sec === "exportar" && (
          <div>
            <div style={{ background: T.white, borderRadius: 14, padding: 16, border: `1px solid ${T.sand}`, marginBottom: 14 }}>
              <p style={{ fontFamily: ff.sans, fontSize: 14, fontWeight: 600, color: T.ink, margin: "0 0 6px" }}>Histórico completo em texto</p>
              <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.muted, margin: "0 0 14px", lineHeight: 1.6 }}>
                Exporta todos os {diary.length} registros com datas, sintomas, alimentação e observações em um arquivo de texto que você pode salvar ou enviar por WhatsApp.
              </p>
              <button onClick={exportTxt} style={{ width: "100%", background: T.moss, color: T.white, border: "none", borderRadius: 12, padding: "13px 0", fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: ff.sans, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                <Ic n="download" sz={17} col={T.white} sw={2} /> Baixar histórico (.txt)
              </button>
            </div>

            <div style={{ background: T.white, borderRadius: 14, padding: 16, border: `1px solid ${T.sand}` }}>
              <p style={{ fontFamily: ff.sans, fontSize: 14, fontWeight: 600, color: T.ink, margin: "0 0 6px" }}>Pré-visualizar</p>
              <pre style={{ fontFamily: ff.sans, fontSize: 11, color: T.muted, margin: 0, whiteSpace: "pre-wrap", lineHeight: 1.7, maxHeight: 300, overflowY: "auto" }}>{buildResumo()}</pre>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

/* ─── Auth Screen ────────────────────────────────────────── */
function AuthScreen({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = () => {
    setErr(""); setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (mode === "register") {
        if (!name.trim()) return setErr("Digite seu nome.");
        if (!email.includes("@")) return setErr("E-mail inválido.");
        if (pw.length < 6) return setErr("Senha deve ter ao menos 6 caracteres.");
        if (pw !== pw2) return setErr("As senhas não coincidem.");
        const users = load("aplv_users", {});
        if (users[email]) return setErr("E-mail já cadastrado.");
        users[email] = { name: name.trim(), ph: hash(pw) };
        localStorage.setItem("aplv_users", JSON.stringify(users));
        const sess = { email, name: name.trim() };
        localStorage.setItem("aplv_session", JSON.stringify(sess));
        onLogin(sess);
      } else {
        if (!email || !pw) return setErr("Preencha e-mail e senha.");
        const u = load("aplv_users", {})[email];
        if (!u || u.ph !== hash(pw)) return setErr("E-mail ou senha incorretos.");
        const sess = { email, name: u.name };
        localStorage.setItem("aplv_session", JSON.stringify(sess));
        onLogin(sess);
      }
    }, 500);
  };

  return (
    <div style={{ minHeight: "100vh", background: T.forest, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "32px 20px", maxWidth: 430, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div style={{ width: 52, height: 52, borderRadius: "50%", background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
          <Ic n="leaf" sz={26} col={T.blush} />
        </div>
        <h1 style={{ fontFamily: ff.serif, fontSize: 32, color: T.white, margin: "0 0 8px", letterSpacing: "-0.5px" }}>APLV+</h1>
        <p style={{ fontFamily: ff.sans, fontSize: 13, color: "rgba(255,255,255,0.5)", margin: 0 }}>Guia para alergias alimentares infantis</p>
      </div>

      <div style={{ background: T.white, borderRadius: 24, padding: "28px 24px", width: "100%", boxShadow: "0 24px 60px rgba(0,0,0,0.3)" }}>
        <div style={{ display: "flex", background: T.sand, borderRadius: 10, padding: 3, marginBottom: 24 }}>
          {[["login", "Entrar"], ["register", "Criar conta"]].map(([m, l]) => (
            <button key={m} onClick={() => { setMode(m); setErr(""); }} style={{ flex: 1, padding: "9px 0", borderRadius: 8, border: "none", background: mode === m ? T.white : "transparent", color: mode === m ? T.forest : T.muted, fontWeight: mode === m ? 700 : 500, fontSize: 13, cursor: "pointer", fontFamily: ff.sans, boxShadow: mode === m ? "0 1px 4px rgba(0,0,0,0.1)" : "none" }}>{l}</button>
          ))}
        </div>

        {mode === "register" && <Input label="Seu nome" placeholder="Como posso te chamar?" value={name} onChange={e => setName(e.target.value)} />}
        <Input label="E-mail" type="email" placeholder="seu@email.com" value={email} onChange={e => setEmail(e.target.value.toLowerCase())} />
        <div style={{ marginBottom: 14 }}>
          <Label>Senha</Label>
          <div style={{ position: "relative" }}>
            <input type={show ? "text" : "password"} placeholder={mode === "register" ? "Mínimo 6 caracteres" : "Sua senha"} value={pw} onChange={e => setPw(e.target.value)} onKeyDown={e => e.key === "Enter" && submit()} style={{ width: "100%", padding: "11px 44px 11px 14px", borderRadius: 10, border: `1.5px solid ${T.sand}`, fontSize: 14, fontFamily: ff.sans, outline: "none", boxSizing: "border-box" }} />
            <button onClick={() => setShow(s => !s)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", display: "flex", padding: 0 }}>
              <Ic n={show ? "eyeoff" : "eye"} sz={17} col={T.stone} />
            </button>
          </div>
        </div>
        {mode === "register" && (
          <div style={{ marginBottom: 14 }}>
            <Label>Confirmar senha</Label>
            <input type={show ? "text" : "password"} placeholder="Repita a senha" value={pw2} onChange={e => setPw2(e.target.value)} onKeyDown={e => e.key === "Enter" && submit()} style={{ width: "100%", padding: "11px 14px", borderRadius: 10, border: `1.5px solid ${T.sand}`, fontSize: 14, fontFamily: ff.sans, outline: "none", boxSizing: "border-box" }} />
          </div>
        )}
        {err && <div style={{ background: "#FAF0EC", borderRadius: 8, padding: "10px 12px", fontSize: 13, color: T.terra, fontFamily: ff.sans, marginBottom: 14 }}>{err}</div>}
        <Btn onClick={submit} disabled={loading}>{loading ? "Aguarde…" : mode === "login" ? "Entrar" : "Criar conta"}</Btn>
        {mode === "login" && <p style={{ fontFamily: ff.sans, fontSize: 12, color: T.muted, textAlign: "center", marginTop: 14, marginBottom: 0 }}>Não tem conta? <button onClick={() => { setMode("register"); setErr(""); }} style={{ background: "none", border: "none", color: T.moss, fontWeight: 700, cursor: "pointer", fontSize: 12, fontFamily: ff.sans }}>Cadastre-se</button></p>}
      </div>
      <p style={{ fontFamily: ff.sans, fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 20 }}>Dados salvos localmente neste dispositivo</p>
    </div>
  );
}

/* ─── Child Profile Setup ────────────────────────────────── */
function ChildSetup({ onSave }) {
  const [childName, setChildName] = useState("");
  const [sex, setSex] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [err, setErr] = useState("");

  const getAge = (bd) => {
    if (!bd) return "";
    const birth = new Date(bd);
    const now = new Date();

    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();

    // Adjust days: if negative, borrow from months
    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      days += prevMonth.getDate();
    }

    // Adjust months: if negative, borrow from years
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const totalMonths = years * 12 + months;

    if (totalMonths === 0 && days === 0) return "Recém-nascida";
    if (totalMonths === 0) return `${days} ${days === 1 ? "dia" : "dias"}`;

    if (totalMonths < 12) {
      return days > 0
        ? `${totalMonths} ${totalMonths === 1 ? "mês" : "meses"} e ${days} ${days === 1 ? "dia" : "dias"}`
        : `${totalMonths} ${totalMonths === 1 ? "mês" : "meses"}`;
    }

    const daysStr = days > 0 ? ` e ${days} ${days === 1 ? "dia" : "dias"}` : "";
    if (months === 0) return `${years} ${years === 1 ? "ano" : "anos"}${daysStr}`;
    return `${years} ${years === 1 ? "ano" : "anos"}, ${months} ${months === 1 ? "mês" : "meses"}${daysStr}`;
  };

  const save = () => {
    if (!childName.trim()) return setErr("Digite o nome da criança.");
    if (!sex) return setErr("Selecione o sexo.");
    if (!birthDate) return setErr("Informe a data de nascimento.");
    onSave({ name: childName.trim(), sex, birthDate, age: getAge(birthDate) });
  };

  return (
    <div style={{ minHeight: "100vh", background: T.cream, maxWidth: 430, margin: "0 auto", display: "flex", flexDirection: "column" }}>
      <div style={{ background: T.forest, padding: "24px 20px 28px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Ic n="child" sz={22} col={T.blush} />
          <span style={{ fontFamily: ff.serif, fontSize: 18, color: T.white }}>Perfil da criança</span>
        </div>
        <p style={{ fontFamily: ff.sans, fontSize: 13, color: "rgba(255,255,255,0.55)", margin: "8px 0 0" }}>Vamos personalizar o app para o seu bebê</p>
      </div>

      <div style={{ flex: 1, padding: "28px 20px" }}>
        <div style={{ marginBottom: 20 }}>
          <Label>Nome da criança</Label>
          <input placeholder="Ex: Ana, Pedro…" value={childName} onChange={e => setChildName(e.target.value)} style={{ width: "100%", padding: "13px 16px", borderRadius: 12, border: `1.5px solid ${T.sand}`, fontSize: 15, fontFamily: ff.sans, outline: "none", boxSizing: "border-box", background: T.white }} />
        </div>

        <div style={{ marginBottom: 20 }}>
          <Label>Sexo</Label>
          <div style={{ display: "flex", gap: 10 }}>
            {[["F", "Feminino"], ["M", "Masculino"]].map(([v, l]) => (
              <button key={v} onClick={() => setSex(v)} style={{ flex: 1, padding: "13px 0", borderRadius: 12, border: `1.5px solid ${sex === v ? T.moss : T.sand}`, background: sex === v ? T.moss : T.white, color: sex === v ? T.white : T.muted, fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: ff.sans, transition: "all 0.2s" }}>{l}</button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 28 }}>
          <Label>Data de nascimento</Label>
          <input type="date" value={birthDate} onChange={e => setBirthDate(e.target.value)} max={new Date().toISOString().split("T")[0]} style={{ width: "100%", padding: "13px 16px", borderRadius: 12, border: `1.5px solid ${T.sand}`, fontSize: 15, fontFamily: ff.sans, outline: "none", boxSizing: "border-box", background: T.white }} />
          {birthDate && <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.moss, marginTop: 8, marginBottom: 0 }}>{getAge(birthDate)}</p>}
        </div>

        {err && <div style={{ background: "#FAF0EC", borderRadius: 10, padding: "12px 14px", fontSize: 13, color: T.terra, fontFamily: ff.sans, marginBottom: 16 }}>{err}</div>}
        <Btn onClick={save}>Continuar</Btn>
      </div>
    </div>
  );
}

/* ─── Main App ──────────────────────────────────────────── */
export default function App() {
  const [user, setUser] = useState(() => load("aplv_session", null));
  const [child, setChild] = useState(() => load("aplv_child", null));

  const computeAge = (bd) => {
    if (!bd) return "";
    const birth = new Date(bd), now = new Date();
    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();
    if (days < 0) { months -= 1; days += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
    if (months < 0) { years -= 1; months += 12; }
    const tm = years * 12 + months;
    if (tm === 0 && days === 0) return "Recém-nascida";
    if (tm === 0) return `${days} ${days === 1 ? "dia" : "dias"}`;
    const ds = days > 0 ? ` e ${days} ${days === 1 ? "dia" : "dias"}` : "";
    if (tm < 12) return `${tm} ${tm === 1 ? "mês" : "meses"}${ds}`;
    const ms = months > 0 ? `, ${months} ${months === 1 ? "mês" : "meses"}` : "";
    return `${years} ${years === 1 ? "ano" : "anos"}${ms}${ds}`;
  };
  const [tab, setTab] = useState("home");
  const [allergies, setAllergies] = useState(() => load("aplv_allergies", []));
  const [customName, setCustomName] = useState("");
  const [searchFood, setSearchFood] = useState("");
  const [foodView, setFoodView] = useState("forbidden");
  const [diary, setDiary] = useState(() => load("aplv_diary", []));
  const [showEntry, setShowEntry] = useState(false);
  const [newEntry, setNewEntry] = useState({ date: new Date().toISOString().split("T")[0], symptoms: [], note: "", foods: "" });
  const [appts, setAppts] = useState(() => load("aplv_appts", []));
  const [showAppt, setShowAppt] = useState(false);
  const [newAppt, setNewAppt] = useState({ date: "", doctor: "", specialty: "", notes: "", next: "" });
  const [expTip, setExpTip] = useState(null);
  const [expRec, setExpRec] = useState(null);

  useEffect(() => { localStorage.setItem("aplv_allergies", JSON.stringify(allergies)); }, [allergies]);
  useEffect(() => { localStorage.setItem("aplv_diary", JSON.stringify(diary)); }, [diary]);
  useEffect(() => { localStorage.setItem("aplv_appts", JSON.stringify(appts)); }, [appts]);

  if (!user) return <AuthScreen onLogin={u => { setUser(u); }} />;
  if (!child) return <ChildSetup onSave={c => { localStorage.setItem("aplv_child", JSON.stringify(c)); setChild(c); }} />;

  const logout = () => { localStorage.removeItem("aplv_session"); setUser(null); };

  const toggleAllergy = id => setAllergies(p => p.includes(id) ? p.filter(a => a !== id) : [...p, id]);

  const addCustom = () => {
    const nm = customName.trim(); if (!nm) return;
    const id = "c_" + nm.toLowerCase().replace(/\s+/g, "_");
    DB[id] = { label: nm, derivatives: [{ name: nm, detail: "e todos os derivados", risk: "direct" }], labelTerms: [{ term: nm, level: "danger" }] };
    if (!allergies.includes(id)) setAllergies(p => [...p, id]);
    setCustomName("");
  };

  const forbidden = allergies.flatMap(id => (DB[id]?.derivatives || []).map(d => ({ ...d, allergen: DB[id]?.label })));
  const activeLabels = allergies.flatMap(id => (DB[id]?.labelTerms || []).map(t => ({ ...t, allergen: DB[id]?.label })));
  const safeRecipes = RECIPES.filter(r => r.allergens.every(a => !allergies.includes(a)));

  const filteredForbidden = forbidden.filter(f =>
    f.name.toLowerCase().includes(searchFood.toLowerCase()) ||
    (f.allergen || "").toLowerCase().includes(searchFood.toLowerCase()) ||
    (f.detail || "").toLowerCase().includes(searchFood.toLowerCase())
  );

  const addEntry = () => {
    if (!newEntry.date) return;
    setDiary(p => [{ ...newEntry, id: Date.now() }, ...p]);
    setNewEntry({ date: new Date().toISOString().split("T")[0], symptoms: [], note: "", foods: "" });
    setShowEntry(false);
  };

  const addAppt = () => {
    if (!newAppt.date || !newAppt.doctor) return;
    setAppts(p => [{ ...newAppt, id: Date.now() }, ...p]);
    setNewAppt({ date: "", doctor: "", specialty: "", notes: "", next: "" });
    setShowAppt(false);
  };

  const TABS = [
    { id: "home", label: "Início", icon: "home" },
    { id: "foods", label: "Alimentos", icon: "leaf" },
    { id: "label", label: "Rótulo", icon: "tag" },
    { id: "diary", label: "Diário", icon: "cal" },
    { id: "relatorio", label: "Relatório", icon: "chart" },
    { id: "mais", label: "Mais", icon: "dots" },
  ];

  const SectionTitle = ({ title, sub }) => (
    <div style={{ padding: "20px 20px 0" }}>
      <h2 style={{ fontFamily: ff.serif, fontSize: 22, color: T.forest, margin: "0 0 4px", letterSpacing: "-0.3px" }}>{title}</h2>
      {sub && <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.muted, margin: 0 }}>{sub}</p>}
    </div>
  );

  return (
    <div style={{ fontFamily: ff.sans, background: T.cream, minHeight: "100vh", maxWidth: 430, margin: "0 auto", paddingBottom: 80 }}>

      {/* Header */}
      <div style={{ background: T.forest, padding: "18px 20px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Ic n="leaf" sz={16} col={T.blush} />
              <span style={{ fontFamily: ff.serif, fontSize: 17, color: T.white, letterSpacing: "0.3px" }}>APLV+</span>
            </div>
            <p style={{ fontFamily: ff.sans, fontSize: 12, color: "rgba(255,255,255,0.5)", margin: "3px 0 0" }}>
              {child.name} · {child ? computeAge(child.birthDate) : ""} · {child.sex === "F" ? "Menina" : "Menino"}
            </p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => setTab("allergies")} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8, padding: "7px 10px", cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>
              <Ic n="gear" sz={14} col="rgba(255,255,255,0.7)" />
            </button>
            <button onClick={logout} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8, padding: "7px 12px", cursor: "pointer", fontFamily: ff.sans, fontSize: 12, color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>Sair</button>
          </div>
        </div>
      </div>

      {/* HOME */}
      {tab === "home" && (
        <div>
          {/* Child card */}
          <div style={{ margin: "20px 16px 0", background: T.white, borderRadius: 18, overflow: "hidden", border: `1px solid ${T.sand}`, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
            <div style={{ background: T.moss, padding: "18px 20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Ic n="child" sz={22} col={T.white} />
                </div>
                <div>
                  <p style={{ fontFamily: ff.serif, fontSize: 18, color: T.white, margin: 0 }}>{child.name}</p>
                  <p style={{ fontFamily: ff.sans, fontSize: 12, color: "rgba(255,255,255,0.65)", margin: "2px 0 0" }}>{child ? computeAge(child.birthDate) : ""} · {child.sex === "F" ? "Menina" : "Menino"}</p>
                </div>
              </div>
            </div>
            <div style={{ padding: "14px 20px" }}>
              {allergies.length === 0 ? (
                <button onClick={() => setTab("allergies")} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", background: "none", border: "none", cursor: "pointer", padding: 0, fontFamily: ff.sans }}>
                  <span style={{ fontSize: 13, color: T.muted }}>Nenhuma alergia cadastrada</span>
                  <span style={{ fontSize: 12, color: T.moss, fontWeight: 600 }}>Configurar</span>
                </button>
              ) : (
                <div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 8 }}>
                    {allergies.map(id => <Pill key={id} color={T.moss} bg={T.sand}>{DB[id]?.label}</Pill>)}
                  </div>
                  <button onClick={() => setTab("allergies")} style={{ background: "none", border: "none", fontSize: 12, color: T.muted, cursor: "pointer", fontFamily: ff.sans, padding: 0 }}>Editar alergias</button>
                </div>
              )}
            </div>
          </div>

          {/* Quick access grid */}
          <div style={{ padding: "20px 16px 0" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { id: "foods", title: "Alimentos", sub: `${forbidden.length} bloqueados`, icon: "leaf", accent: T.moss },
                { id: "label", title: "Rótulo com IA", sub: "Busca e foto", icon: "tag", accent: T.terra },
                { id: "diary", title: "Diário", sub: `${diary.length} registros`, icon: "cal", accent: T.forest },
                { id: "onde", title: "Onde Comprar", sub: "Fórmulas e lojas", icon: "cart", accent: T.warn },
              ].map(item => (
                <button key={item.id} onClick={() => setTab(item.id)} style={{ background: T.white, border: `1px solid ${T.sand}`, borderRadius: 16, padding: "18px 16px", textAlign: "left", cursor: "pointer", boxShadow: "0 1px 6px rgba(0,0,0,0.04)" }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: T.sand, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                    <Ic n={item.icon} sz={17} col={item.accent} />
                  </div>
                  <p style={{ fontFamily: ff.sans, fontSize: 14, fontWeight: 700, color: T.ink, margin: "0 0 3px" }}>{item.title}</p>
                  <p style={{ fontFamily: ff.sans, fontSize: 11, color: T.muted, margin: 0 }}>{item.sub}</p>
                </button>
              ))}
            </div>
          </div>

          {diary.length > 0 && (
            <div style={{ padding: "20px 16px 0" }}>
              <Label>Último registro</Label>
              <Card style={{ cursor: "pointer" }} onClick={() => setTab("diary")}>
                <p style={{ fontFamily: ff.sans, fontSize: 11, color: T.stone, margin: "0 0 8px" }}>{diary[0].date}</p>
                {diary[0].symptoms.length > 0 && <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 6 }}>{diary[0].symptoms.map(s => <Pill key={s} color={s === "Boa reação" ? T.moss : T.terra} bg={s === "Boa reação" ? "#EEF5F0" : "#FAF0EC"}>{s}</Pill>)}</div>}
                {diary[0].foods && <p style={{ fontFamily: ff.sans, fontSize: 12, color: T.muted, margin: "0 0 2px" }}>{diary[0].foods}</p>}
                {diary[0].note && <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.ink, margin: 0 }}>{diary[0].note}</p>}
              </Card>
            </div>
          )}
        </div>
      )}

      {/* ALLERGIES */}
      {tab === "allergies" && (
        <div>
          <SectionTitle title="Alergias" sub="Selecione as alergias do bebê" />
          <div style={{ padding: "16px 16px 0" }}>
            {Object.entries(DB).filter(([id]) => !id.startsWith("c_")).map(([id, info]) => {
              const active = allergies.includes(id);
              return (
                <button key={id} onClick={() => toggleAllergy(id)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", background: active ? "#EEF5F0" : T.white, borderRadius: 12, padding: "14px 16px", border: `1.5px solid ${active ? T.moss : T.sand}`, cursor: "pointer", fontFamily: ff.sans, marginBottom: 8, textAlign: "left", transition: "all 0.2s" }}>
                  <div>
                    <p style={{ fontFamily: ff.sans, fontSize: 14, fontWeight: 600, color: T.ink, margin: "0 0 2px" }}>{info.label}</p>
                    <p style={{ fontFamily: ff.sans, fontSize: 11, color: T.muted, margin: 0 }}>{info.derivatives.length} itens mapeados</p>
                  </div>
                  <div style={{ width: 22, height: 22, borderRadius: "50%", background: active ? T.moss : T.sand, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {active && <Ic n="check" sz={12} col={T.white} sw={2.5} />}
                  </div>
                </button>
              );
            })}
            <div style={{ marginTop: 8, marginBottom: 8 }}>
              <Label>Adicionar outra alergia</Label>
              <div style={{ display: "flex", gap: 8 }}>
                <input placeholder="Ex: Manga, Corante…" value={customName} onChange={e => setCustomName(e.target.value)} onKeyDown={e => e.key === "Enter" && addCustom()} style={{ flex: 1, padding: "11px 14px", borderRadius: 10, border: `1.5px solid ${T.sand}`, fontSize: 13, fontFamily: ff.sans, outline: "none" }} />
                <button onClick={addCustom} style={{ background: T.moss, color: T.white, border: "none", borderRadius: 10, width: 44, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
                  <Ic n="plus" sz={18} col={T.white} sw={2} />
                </button>
              </div>
            </div>
            {allergies.filter(id => id.startsWith("c_")).map(id => (
              <div key={id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#FAF0EC", borderRadius: 10, padding: "10px 14px", marginBottom: 6 }}>
                <span style={{ fontFamily: ff.sans, fontSize: 13, color: T.terra }}>{DB[id]?.label}</span>
                <button onClick={() => toggleAllergy(id)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", padding: 0 }}><Ic n="x" sz={16} col={T.terra} /></button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FOODS */}
      {tab === "foods" && (
        <div>
          <SectionTitle title="Alimentos" sub={`${forbidden.length} itens a evitar para as alergias de ${child.name}`} />
          <div style={{ padding: "16px 16px 0" }}>
            {allergies.length === 0 ? (
              <Card style={{ textAlign: "center", padding: "32px 20px" }}>
                <Ic n="gear" sz={28} col={T.stone} />
                <p style={{ fontFamily: ff.sans, fontSize: 14, color: T.muted, marginTop: 12, marginBottom: 16 }}>Configure as alergias do bebê primeiro.</p>
                <Btn onClick={() => setTab("allergies")}>Configurar alergias</Btn>
              </Card>
            ) : (
              <>
                <div style={{ display: "flex", background: T.sand, borderRadius: 10, padding: 3, marginBottom: 16 }}>
                  {["forbidden", "allowed"].map(v => (
                    <button key={v} onClick={() => setFoodView(v)} style={{ flex: 1, padding: "9px 0", borderRadius: 8, border: "none", background: foodView === v ? T.white : "transparent", color: foodView === v ? T.forest : T.muted, fontWeight: foodView === v ? 700 : 500, fontSize: 13, cursor: "pointer", fontFamily: ff.sans, boxShadow: foodView === v ? "0 1px 4px rgba(0,0,0,0.1)" : "none" }}>
                      {v === "forbidden" ? `Evitar (${forbidden.length})` : "Seguros"}
                    </button>
                  ))}
                </div>
                <div style={{ display: "flex", alignItems: "center", background: T.white, borderRadius: 10, border: `1.5px solid ${T.sand}`, padding: "0 12px", marginBottom: 16 }}>
                  <Ic n="search" sz={16} col={T.stone} />
                  <input placeholder="Buscar alimento…" value={searchFood} onChange={e => setSearchFood(e.target.value)} style={{ flex: 1, padding: "11px 10px", border: "none", fontSize: 13, fontFamily: ff.sans, outline: "none", background: "transparent" }} />
                </div>

                {foodView === "forbidden" ? (() => {
                  const direct = filteredForbidden.filter(f => f.risk !== "trace");
                  const trace = filteredForbidden.filter(f => f.risk === "trace");
                  if (!direct.length && !trace.length) return <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.muted, textAlign: "center", padding: "28px 0" }}>Nenhum resultado para "{searchFood}".</p>;
                  return (
                    <>
                      {direct.length > 0 && (
                        <>
                          <Label>Contém diretamente — evitar sempre</Label>
                          {direct.map((f, i) => (
                            <div key={i} style={{ background: T.white, borderRadius: 12, padding: "13px 16px", border: `1px solid ${T.sand}`, borderLeft: `3px solid ${T.terra}`, marginBottom: 8 }}>
                              <p style={{ fontFamily: ff.sans, fontSize: 13, fontWeight: 600, color: T.ink, margin: "0 0 3px" }}>{f.name}</p>
                              <p style={{ fontFamily: ff.sans, fontSize: 12, color: T.muted, margin: "0 0 6px" }}>{f.detail}</p>
                              <Pill color={T.terra} bg="#FAF0EC">{f.allergen}</Pill>
                            </div>
                          ))}
                        </>
                      )}
                      {trace.length > 0 && (
                        <>
                          <div style={{ marginTop: 16 }}><Label>Risco de contaminação cruzada — verificar rótulo</Label></div>
                          <div style={{ background: "#FBF5EC", borderRadius: 10, padding: "10px 14px", fontSize: 12, fontFamily: ff.sans, color: T.warn, marginBottom: 12, lineHeight: 1.6 }}>
                            Produtos fabricados no mesmo local ou equipamento do alérgeno. Leia o rótulo antes de oferecer ao bebê.
                          </div>
                          {trace.map((f, i) => (
                            <div key={i} style={{ background: T.white, borderRadius: 12, padding: "13px 16px", border: `1px solid ${T.sand}`, borderLeft: `3px solid ${T.warn}`, marginBottom: 8 }}>
                              <p style={{ fontFamily: ff.sans, fontSize: 13, fontWeight: 600, color: T.ink, margin: "0 0 3px" }}>{f.name}</p>
                              <p style={{ fontFamily: ff.sans, fontSize: 12, color: T.muted, margin: "0 0 6px" }}>{f.detail}</p>
                              <Pill color={T.warn} bg="#FBF5EC">{f.allergen}</Pill>
                            </div>
                          ))}
                        </>
                      )}
                    </>
                  );
                })() : (
                  <>
                    <Label>Naturalmente seguros</Label>
                    {[
                      { name: "Frutas frescas", detail: "todas in natura" },
                      { name: "Legumes e verduras", detail: "todos os naturais" },
                      { name: "Arroz", detail: "grão natural" },
                      { name: "Feijão e lentilha", detail: "verificar alergia a leguminosas" },
                      { name: "Batata-doce", detail: "ótima para papinha" },
                      { name: "Azeite de oliva", detail: "puro, sem mistura" },
                      { name: "Água de coco", detail: "natural ou industrializada pura" },
                    ].filter(f => f.name.toLowerCase().includes(searchFood.toLowerCase())).map((f, i) => (
                      <div key={i} style={{ background: T.white, borderRadius: 12, padding: "13px 16px", border: `1px solid ${T.sand}`, borderLeft: `3px solid ${T.moss}`, marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div>
                          <p style={{ fontFamily: ff.sans, fontSize: 13, fontWeight: 600, color: T.ink, margin: "0 0 2px" }}>{f.name}</p>
                          <p style={{ fontFamily: ff.sans, fontSize: 12, color: T.muted, margin: 0 }}>{f.detail}</p>
                        </div>
                        <Ic n="check" sz={16} col={T.moss} sw={2} />
                      </div>
                    ))}
                  </>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* LABEL */}
      {tab === "label" && <LabelTab allergies={allergies} activeLabels={activeLabels} />}

      {/* DIARY */}
      {tab === "diary" && (
        <div>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", padding: "20px 16px 0" }}>
            <div>
              <h2 style={{ fontFamily: ff.serif, fontSize: 22, color: T.forest, margin: "0 0 4px" }}>Diário de {child.name}</h2>
              <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.muted, margin: 0 }}>Registre sintomas e reações</p>
            </div>
            <button onClick={() => setShowEntry(true)} style={{ background: T.moss, color: T.white, border: "none", borderRadius: 10, padding: "9px 14px", cursor: "pointer", fontFamily: ff.sans, fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
              <Ic n="plus" sz={14} col={T.white} sw={2.5} /> Novo
            </button>
          </div>
          <div style={{ padding: "16px 16px 0" }}>
            {showEntry && (
              <Card style={{ marginBottom: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
                <p style={{ fontFamily: ff.serif, fontSize: 16, color: T.forest, margin: "0 0 16px" }}>Novo registro</p>
                <Input label="Data" type="date" value={newEntry.date} onChange={e => setNewEntry({ ...newEntry, date: e.target.value })} />
                <Label>Sintomas observados</Label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 14 }}>
                  {SYMPTOMS.map(s => {
                    const on = newEntry.symptoms.includes(s);
                    return <button key={s} onClick={() => setNewEntry(e => ({ ...e, symptoms: on ? e.symptoms.filter(x => x !== s) : [...e.symptoms, s] }))} style={{ padding: "7px 12px", borderRadius: 20, border: `1.5px solid ${on ? T.moss : T.sand}`, background: on ? T.moss : T.white, color: on ? T.white : T.muted, fontSize: 12, cursor: "pointer", fontFamily: ff.sans, fontWeight: on ? 600 : 400, transition: "all 0.15s" }}>{s}</button>;
                  })}
                </div>
                <Input label="O que comeu hoje?" placeholder="Ex: papinha de batata, frango…" value={newEntry.foods} onChange={e => setNewEntry({ ...newEntry, foods: e.target.value })} />
                <Label>Observações</Label>
                <textarea placeholder="Vomitou, fezes com muco, dormiu bem…" value={newEntry.note} onChange={e => setNewEntry({ ...newEntry, note: e.target.value })} style={{ width: "100%", padding: "11px 14px", borderRadius: 10, border: `1.5px solid ${T.sand}`, fontSize: 13, fontFamily: ff.sans, outline: "none", resize: "none", height: 70, boxSizing: "border-box" }} />
                <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                  <Btn variant="ghost" onClick={() => setShowEntry(false)} style={{ flex: 1 }}>Cancelar</Btn>
                  <Btn onClick={addEntry} style={{ flex: 2 }}>Salvar</Btn>
                </div>
              </Card>
            )}
            {diary.length === 0
              ? <div style={{ textAlign: "center", padding: "44px 20px" }}><Ic n="cal" sz={32} col={T.stone} /><p style={{ fontFamily: ff.sans, fontSize: 14, color: T.muted, marginTop: 14 }}>Nenhum registro ainda.</p></div>
              : diary.map(e => (
                <Card key={e.id} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ fontFamily: ff.sans, fontSize: 11, color: T.stone, letterSpacing: "0.05em" }}>{e.date}</span>
                    <button onClick={() => setDiary(p => p.filter(x => x.id !== e.id))} style={{ background: "none", border: "none", cursor: "pointer", display: "flex" }}><Ic n="trash" sz={14} col={T.stone} /></button>
                  </div>
                  {e.symptoms.length > 0 && <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 8 }}>{e.symptoms.map(s => <Pill key={s} color={s === "Boa reação" ? T.moss : T.terra} bg={s === "Boa reação" ? "#EEF5F0" : "#FAF0EC"}>{s}</Pill>)}</div>}
                  {e.foods && <p style={{ fontFamily: ff.sans, fontSize: 12, color: T.muted, margin: "0 0 4px" }}>{e.foods}</p>}
                  {e.note && <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.ink, margin: 0, lineHeight: 1.5 }}>{e.note}</p>}
                </Card>
              ))}
          </div>
        </div>
      )}

      {/* ONDE */}
      {tab === "onde" && <OndeTab />}

      {/* RELATORIO */}
      {tab === "relatorio" && <RelatorioTab diary={diary} child={child} allergies={allergies} />}

      {/* MAIS */}
      {tab === "mais" && (
        <div>
          <SectionTitle title="Mais" sub="Consultas, dicas e receitas" />
          <div style={{ padding: "16px 16px 0" }}>

            {/* Consultas */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <Label>Consultas médicas</Label>
              <button onClick={() => setShowAppt(true)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, fontFamily: ff.sans, fontSize: 12, color: T.moss, fontWeight: 600 }}>
                <Ic n="plus" sz={14} col={T.moss} sw={2.5} /> Nova
              </button>
            </div>
            {showAppt && (
              <Card style={{ marginBottom: 14, boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
                <p style={{ fontFamily: ff.serif, fontSize: 15, color: T.forest, margin: "0 0 14px" }}>Nova consulta</p>
                {[{ label: "Data", key: "date", type: "date" }, { label: "Médico(a)", key: "doctor", type: "text", ph: "Ex: Dra. Ana Lima" }, { label: "Especialidade", key: "specialty", type: "text", ph: "Ex: Alergologista" }, { label: "Próxima consulta", key: "next", type: "date" }].map(f => (
                  <Input key={f.key} label={f.label} type={f.type} placeholder={f.ph || ""} value={newAppt[f.key]} onChange={e => setNewAppt({ ...newAppt, [f.key]: e.target.value })} />
                ))}
                <Label>Anotações</Label>
                <textarea placeholder="Orientações, medicamentos, exames…" value={newAppt.notes} onChange={e => setNewAppt({ ...newAppt, notes: e.target.value })} style={{ width: "100%", padding: "11px 14px", borderRadius: 10, border: `1.5px solid ${T.sand}`, fontSize: 13, fontFamily: ff.sans, outline: "none", resize: "none", height: 70, boxSizing: "border-box", marginBottom: 14 }} />
                <div style={{ display: "flex", gap: 8 }}>
                  <Btn variant="ghost" onClick={() => setShowAppt(false)} style={{ flex: 1 }}>Cancelar</Btn>
                  <Btn onClick={addAppt} style={{ flex: 2 }}>Salvar</Btn>
                </div>
              </Card>
            )}
            {appts.length > 0 && (
              <div style={{ marginBottom: 20 }}>
                {appts.map(a => (
                  <Card key={a.id} style={{ marginBottom: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <p style={{ fontFamily: ff.sans, fontSize: 14, fontWeight: 600, color: T.ink, margin: "0 0 2px" }}>{a.doctor}</p>
                        <p style={{ fontFamily: ff.sans, fontSize: 12, color: T.muted, margin: 0 }}>{a.specialty}</p>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <p style={{ fontFamily: ff.sans, fontSize: 11, color: T.stone, margin: "0 0 4px" }}>{a.date}</p>
                        <button onClick={() => setAppts(p => p.filter(x => x.id !== a.id))} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", marginLeft: "auto" }}><Ic n="trash" sz={13} col={T.stone} /></button>
                      </div>
                    </div>
                    {a.notes && <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.muted, margin: "8px 0 0", paddingTop: 8, borderTop: `1px solid ${T.sand}` }}>{a.notes}</p>}
                    {a.next && <div style={{ marginTop: 8, background: "#EEF5F0", borderRadius: 8, padding: "7px 12px", fontFamily: ff.sans, fontSize: 12, color: T.moss, fontWeight: 600 }}>Próxima consulta: {a.next}</div>}
                  </Card>
                ))}
              </div>
            )}

            {/* Dicas */}
            <Label>Dicas importantes</Label>
            <div style={{ marginBottom: 20 }}>
              {TIPS.map((tip, i) => (
                <div key={i} style={{ background: T.white, borderRadius: 12, border: `1px solid ${T.sand}`, overflow: "hidden", marginBottom: 8 }}>
                  <button onClick={() => setExpTip(expTip === i ? null : i)} style={{ width: "100%", padding: "14px 16px", background: "none", border: "none", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", fontFamily: ff.sans, textAlign: "left" }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: T.ink }}>{tip.title}</span>
                    <Ic n={expTip === i ? "x" : "plus"} sz={15} col={T.stone} />
                  </button>
                  {expTip === i && <div style={{ padding: "0 16px 14px", fontSize: 13, color: T.muted, lineHeight: 1.65, fontFamily: ff.sans, borderTop: `1px solid ${T.sand}` }}>{tip.body}</div>}
                </div>
              ))}
            </div>

            {/* Receitas */}
            <Label>Receitas seguras {allergies.length > 0 && "— filtradas para as alergias cadastradas"}</Label>
            {safeRecipes.map((r, i) => (
              <div key={i} style={{ background: T.white, borderRadius: 12, border: `1px solid ${T.sand}`, overflow: "hidden", marginBottom: 8 }}>
                <button onClick={() => setExpRec(expRec === i ? null : i)} style={{ width: "100%", padding: "14px 16px", background: "none", border: "none", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", fontFamily: ff.sans, textAlign: "left" }}>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 600, color: T.ink, margin: "0 0 3px" }}>{r.name}</p>
                    <p style={{ fontSize: 11, color: T.stone, margin: 0 }}>{r.time} · {r.age}</p>
                  </div>
                  <Ic n={expRec === i ? "x" : "plus"} sz={15} col={T.stone} />
                </button>
                {expRec === i && (
                  <div style={{ padding: "0 16px 16px", borderTop: `1px solid ${T.sand}` }}>
                    <p style={{ fontFamily: ff.sans, fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.stone, margin: "12px 0 6px" }}>Ingredientes</p>
                    {r.ingredients.map((ing, j) => <p key={j} style={{ fontFamily: ff.sans, fontSize: 13, color: T.muted, margin: "0 0 3px" }}>— {ing}</p>)}
                    <p style={{ fontFamily: ff.sans, fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.stone, margin: "12px 0 6px" }}>Preparo</p>
                    <p style={{ fontFamily: ff.sans, fontSize: 13, color: T.ink, lineHeight: 1.65, margin: 0 }}>{r.steps}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Nav */}
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: T.white, borderTop: `1px solid ${T.sand}`, display: "flex", boxShadow: "0 -4px 20px rgba(0,0,0,0.06)" }}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{ flex: 1, padding: "10px 2px 12px", border: "none", background: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <Ic n={t.icon} sz={18} col={tab === t.id ? T.moss : T.stone} sw={tab === t.id ? 2 : 1.5} />
            <span style={{ fontFamily: ff.sans, fontSize: 9, fontWeight: tab === t.id ? 700 : 400, color: tab === t.id ? T.moss : T.stone, letterSpacing: "0.03em" }}>{t.label}</span>
            {tab === t.id && <div style={{ width: 4, height: 4, borderRadius: "50%", background: T.moss }} />}
          </button>
        ))}
      </div>
    </div>
  );
}
