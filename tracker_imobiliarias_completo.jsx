import { useState, useEffect } from "react";

const ALL_DATA = [
  // === PRIORIDADE A — LIGAR PRIMEIRO (core Moema, micro/pequena, <1.5km) ===
  { id: 1, pri: "A", ordem: 1, nome: "R2 Flats", tel: "(11) 3388-5151", dist: "600m", bairro: "Moema", foco: "Flats/Studios", insta: "r2flats_", site: "r2flats.com.br", creci: "23488-J-SP", rating: "—", avaliacoes: "—", descricao: "Especialista em flats desde 2012. Venda e locação de flats em Jardins, Itaim, Moema, Vila Olímpia. ~994 imóveis no ZAP. Equipe treinada. Foco 100% em compactos.", motivo: "TOP 1. Foco 100% flats/studios pra investidor, core Moema, desde 2012. Sinergia perfeita com use.moema.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 2, pri: "A", ordem: 2, nome: "Adriano Silva Imóveis", tel: "(11) 5053-1790", dist: "380m", bairro: "Moema", foco: "Zona Sul 15+ anos", insta: "adrianosilvaimoveis", site: "adrianosilvaimoveis.com.br", creci: "20280", rating: "4.6", avaliacoes: "5", descricao: "15+ anos em Moema. 11-50 func. Jurídico próprio, marketing. Tem imóvel na Al. Anapurus (mesma rua do use.moema). 5.990 imóveis. 4.943 seg. Instagram.", motivo: "TOP 2. Maior estrutura local, 15+ anos, conhece a rua do empreendimento. Instagram forte (4.9k seg).", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 3, pri: "A", ordem: 3, nome: "MJ Imóveis", tel: "(11) 5051-9563", dist: "200m", bairro: "Moema", foco: "Moema 39 anos", insta: "mjimoveisoficial", site: "mjimoveis.com.br", creci: "—", rating: "—", avaliacoes: "—", descricao: "Desde 1986 (39 anos) em Moema. 2ª geração familiar. Av. Sabiá 205 — 200m do empreendimento. Venda, locação, administração. Blog ativo. 664 seg.", motivo: "TOP 3. A mais próxima (200m). 39 anos de Moema. Micro, 2ª geração familiar. Conhece todo mundo no bairro.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 4, pri: "A", ordem: 4, nome: "Coelho & Lima", tel: "(11) 5052-3907", dist: "330m", bairro: "Moema", foco: "Moema/Brooklin", insta: "coelhoelimaimoveis", site: "coelhoelima.com.br", creci: "—", rating: "4.4", avaliacoes: "12", descricao: "Compra, venda, locação e adm. condomínios. Moema, Brooklin, Campo Belo, Itaim, Vila Nova Conceição. 718 imóveis no ZAP. Tem imóveis de 30m² (R$300k).", motivo: "330m, micro, 4.4 rating (12 aval.). Trabalha toda Zona Sul nobre. Tem imóveis na faixa de preço compatível.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 5, pri: "A", ordem: 5, nome: "Taurus Imóveis", tel: "(11) 4580-4647", dist: "180m", bairro: "Moema", foco: "Moema", insta: "taurusimoveis", site: "taurusimoveis.com", creci: "—", rating: "—", avaliacoes: "1", descricao: "R. Graúna, 290 — a 180m do empreendimento. Apenas 1 avaliação Google. Pode ser muito nova ou pouco ativa.", motivo: "180m do empreendimento — vizinha literal. Validar se está ativa (1 avaliação é pouco).", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 6, pri: "A", ordem: 6, nome: "Adriano Silva (cel)", tel: "(11) 95030-9207", dist: "380m", bairro: "Moema", foco: "Backup contato", insta: "—", site: "—", creci: "—", rating: "—", avaliacoes: "—", descricao: "Celular alternativo do Adriano Silva. Ligar se fixo não atender.", motivo: "Backup de telefone. Não é imobiliária separada.", status: "reserva", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 7, pri: "A", ordem: 7, nome: "House Moema", tel: "(11) 98086-3000", dist: "470m", bairro: "Moema", foco: "Local Moema", insta: "housemoema", site: "housemoema.com.br", creci: "—", rating: "—", avaliacoes: "—", descricao: "Micro, core Moema, Al. dos Maracatins. Telefone celular = dono acessível. Pouca presença online.", motivo: "Micro, core Moema, 470m. Tel celular = fala direto com dono. Validar perfil na ligação.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 8, pri: "A", ordem: 8, nome: "Sergio Rabelo Imóveis", tel: "(11) 2198-5555", dist: "400m", bairro: "Moema", foco: "Moema", insta: "sergio_rabeloo", site: "sergiorabeloimoveis.com.br", creci: "—", rating: "—", avaliacoes: "—", descricao: "Core Moema, Av. Moema 546. Dono no nome = acessível. Site próprio.", motivo: "Micro, 400m, dono no nome. Perfil clássico do Amaral. Validar carteira.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 9, pri: "A", ordem: 9, nome: "HGB Imóveis", tel: "Ver site", dist: "560m", bairro: "Moema", foco: "Moema", insta: "hgbimoveis", site: "hgbimoveis.com.br", creci: "—", rating: "—", avaliacoes: "—", descricao: "Av. Macuco, 726 — core Moema. Site e Instagram próprios. Pouca info online.", motivo: "Micro, core Moema, 560m. Buscar telefone no site antes de ligar.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 10, pri: "A", ordem: 10, nome: "Silva Ramos Imóveis", tel: "(11) 5051-2955", dist: "660m", bairro: "Indianópolis", foco: "Indianópolis/Moema", insta: "—", site: "silva-ramos.com", creci: "—", rating: "—", avaliacoes: "—", descricao: "Av. Moema, 265, cj. 134. Horário comercial (Seg-Sex 9-18h, Sáb 9-12h). Escritório real. Sem Instagram.", motivo: "Micro tradicional com horário estruturado = escritório real, profissional. 660m.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 11, pri: "A", ordem: 11, nome: "Adriano Silva Imóveis (Moema)", tel: "(11) 5053-1790", dist: "380m", bairro: "Moema", foco: "Zona Sul 15+ anos", insta: "adrianosilvaimoveis", site: "adrianosilvaimoveis.com.br", creci: "20280", rating: "4.6", avaliacoes: "5", descricao: "Imobiliária especializada na região da Zona Sul Nobre com quase duas décadas.", motivo: "Duplicado removido — usar linha #2.", status: "reserva", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 12, pri: "A", ordem: 12, nome: "Imóveis PRO", tel: "Ver site", dist: "430m", bairro: "Moema", foco: "Investidor?", insta: "imoveispro", site: "imoveispro.com.br", creci: "—", rating: "5.0", avaliacoes: "—", descricao: "Endereço vago (só 'Moema'). 5.0 Google Rating. Nome sugere foco profissional/investidor.", motivo: "5.0 rating, nome sugere investidor. Mas sem endereço claro — pode ser digital-only. Buscar tel no site.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 13, pri: "A", ordem: 13, nome: "Anglo Americana Imóveis", tel: "(11) 3887-4555", dist: "1.1km", bairro: "Moema", foco: "Moema", insta: "anglo_americana_imoveis", site: "angloamericana.com.br", creci: "—", rating: "5.0", avaliacoes: "4", descricao: "Av. Rep. do Líbano, 1190. Horário estruturado (Seg-Sex 9-18h, Sáb 9-12h). 5.0 rating mas apenas 4 avaliações.", motivo: "5.0 rating, horário profissional. Pode ser muito pequena (4 avaliações). Vale ligar pra validar.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 14, pri: "A", ordem: 14, nome: "RE/MAX Front", tel: "Ver site", dist: "550m", bairro: "Moema", foco: "Franquia", insta: "remaxfront", site: "remaxfront.usesquare.com.br", creci: "—", rating: "—", avaliacoes: "—", descricao: "Franquia RE/MAX na Av. Miruna, 561. Marca dá estrutura e treinamento, mas autonomia depende do franqueado.", motivo: "Marca RE/MAX + core Moema. Risco: franqueado pode não ter autonomia pra fechar parceria sozinho.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 15, pri: "A", ordem: 15, nome: "Vila Moema Imóveis", tel: "(11) 98206-8551", dist: "~Moema", bairro: "Moema", foco: "Local", insta: "vilamoemaimoveis", site: "vilamoema.com.br", creci: "—", rating: "—", avaliacoes: "—", descricao: "Sem endereço. Telefone celular. Nome indica foco Moema.", motivo: "Nome foco Moema + tel celular = dono direto. Mas sem endereço — validar se tem escritório.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 16, pri: "A", ordem: 16, nome: "MyBroker", tel: "Ver site", dist: "1.5km", bairro: "V.Olímpia", foco: "Boutique", insta: "mybroker.sp", site: "mybroker.com.br", creci: "—", rating: "—", avaliacoes: "—", descricao: "Av. Dr. Cardoso de Melo, 878, sl. 52. Boutique Vila Olímpia/Itaim. Pode ser praça diferente de Moema.", motivo: "Boutique 1.5km. Se tiver carteira de investidores que olham Moema = sinergia. Vila Olímpia pode ser praça diferente.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },

  // === PRIORIDADE B — SEGUNDA RODADA (adjacentes, borda do raio, rede média) ===
  { id: 17, pri: "B", ordem: 17, nome: "Mello Imóveis", tel: "(11) 2578-4183", dist: "1.2km", bairro: "Indianópolis", foco: "Misto", insta: "mello_imoveis", site: "melloimoveis3000.com.br", creci: "—", rating: "—", avaliacoes: "—", descricao: "Av. Indianópolis, 3000. Micro, bairro adjacente a Moema.", motivo: "Micro em Indianópolis, 1.2km. Adjacente a Moema — boa pra segunda rodada se faltar parceiros no core.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 18, pri: "B", ordem: 18, nome: "Planal Imóveis", tel: "(11) 2276-3844", dist: "1.7km", bairro: "P.Paulista", foco: "Misto", insta: "planal_imoveis", site: "planalimoveis.com.br", creci: "—", rating: "—", avaliacoes: "—", descricao: "Al. dos Tupinás, 559. Micro em Planalto Paulista, adjacente a Moema.", motivo: "Micro, 1.74km, Planalto Paulista adjacente. Segunda rodada.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 19, pri: "B", ordem: 19, nome: "Lello Imóveis Moema", tel: "(11) 5095-5900", dist: "820m", bairro: "Moema", foco: "Rede média", insta: "lelloimoveis", site: "lelloimoveis.com.br", creci: "—", rating: "4.5", avaliacoes: "62", descricao: "Al. dos Nhambiquaras, 1045. Rede média (15-30 corretores). 4.5 rating, 62 avaliações. Marca conhecida.", motivo: "Rede média — não é micro ideal do Amaral, mas 4.5 rating com 62 aval. mostra atividade. Core Moema. Se as micros não performarem, vale tentar.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 20, pri: "B", ordem: 20, nome: "Leardi Moema Índios", tel: "—", dist: "870m", bairro: "Moema", foco: "Rede média", insta: "leardi.official", site: "moemaindios214.leardi.com.br", creci: "—", rating: "—", avaliacoes: "—", descricao: "Al. dos Jurupis, 455. Rede média/grande. Core Moema mas pode não dar atenção dedicada.", motivo: "Rede média/grande — Amaral disse pra focar em micro. Mas core Moema. Mesma lógica da Lello: segunda opção.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 21, pri: "B", ordem: 21, nome: "Casa 192", tel: "(11) 5042-1000", dist: "1.9km", bairro: "Campo Belo", foco: "Misto", insta: "casa192_imoveis", site: "casa192.com", creci: "—", rating: "—", avaliacoes: "—", descricao: "R. Antonio Comparato, 192. Campo Belo, limite do raio de 2km (1.93km).", motivo: "Campo Belo, limite do raio. Corretor de Campo Belo pode não priorizar Moema. Segunda rodada.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 22, pri: "B", ordem: 22, nome: "Moema Imóveis e Adm.", tel: "(11) 5051-4311", dist: "2.0km", bairro: "Ibirapuera", foco: "Administração", insta: "moemaimoveisltda", site: "moemaimoveis.com.br", creci: "—", rating: "—", avaliacoes: "—", descricao: "Av. Rep. do Líbano, 2254. Desde 1969 (56 anos!). 'Adm.' no nome — pode entender obra por administração. Médio/alto padrão Zona Sul.", motivo: "Borda do raio (2.01km) MAS desde 1969 e 'Adm.' no nome é único — pode entender obra por administração melhor que outras. Vale investigar.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 23, pri: "B", ordem: 23, nome: "Casas Moema", tel: "(11) 98264-4230", dist: "~Moema", bairro: "Moema", foco: "Residencial", insta: "casasmoema", site: "casasmoema.com.br", creci: "—", rating: "—", avaliacoes: "—", descricao: "Sem endereço. Nome 'Casas' sugere foco em casas/residencial — não studios/compactos.", motivo: "Nome 'Casas' sugere foco residencial, sem endereço. Baixa sinergia com studios pra investidor. Só ligar se sobrar tempo.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 24, pri: "B", ordem: 24, nome: "Ibirapuera Imóveis", tel: "—", dist: "1.6km", bairro: "Ibirapuera", foco: "Misto", insta: "—", site: "ibirapueraimoveis.com.br", creci: "—", rating: "—", avaliacoes: "—", descricao: "Sem endereço, sem telefone, sem Instagram. Só site.", motivo: "Sem endereço e sem telefone — impossível abordar presencialmente. Tentar via site se todas as outras falharem.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },

  // === PRIORIDADE C — FORA DO RAIO (>2km ou praça diferente) ===
  { id: 25, pri: "C", ordem: 25, nome: "Moema Vitória Imóveis", tel: "(11) 5103-0300", dist: "2.7km", bairro: "Cid.Monções", foco: "Misto", insta: "moemavitoriaimoveis", site: "moemavitoria.com.br", creci: "—", rating: "—", avaliacoes: "—", descricao: "Av. Pe. A.J. dos Santos, 1282. Cidade Monções, 2.67km. 'Moema' no nome mas está longe.", motivo: "Fora do raio (2.67km), Cidade Monções. Apesar do nome 'Moema', praça diferente.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 26, pri: "C", ordem: 26, nome: "SP House Imóveis", tel: "(11) 3554-3676", dist: "2.3km", bairro: "P.Paulista", foco: "Misto", insta: "sphouseimoveis", site: "sphouseimoveis.com", creci: "—", rating: "—", avaliacoes: "—", descricao: "Av. José M. Whitaker, 890. Planalto Paulista, 2.25km.", motivo: "Fora do raio (2.25km). Planalto Paulista distante.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 27, pri: "C", ordem: 27, nome: "Propriê Imóveis", tel: "(11) 4545-5000", dist: "3.1km", bairro: "Brooklin", foco: "Misto", insta: "proprieimoveis", site: "proprie.com.br", creci: "—", rating: "—", avaliacoes: "—", descricao: "Brooklin Paulista, 3.06km. Praça diferente de Moema — corretores em SP não misturam praça (Amaral).", motivo: "Fora do raio (3km), Brooklin. Corretor de Brooklin não trabalha Moema.", status: "pendente", visita: "", sinergia: "", obs: "", investidor: "", compacto: "", corretores: "", parceria: "" },

  // === DESCARTADAS — NÃO ABORDAR ===
  { id: 28, pri: "X", ordem: 28, nome: "Lopes Elite", tel: "—", dist: "980m", bairro: "Indianópolis", foco: "Rede grande", insta: "lopeselitemoema", site: "elite.lopes.com.br", creci: "—", rating: "—", avaliacoes: "—", descricao: "Av. Ibirapuera, 2033. Rede Lopes — grande demais, não vai dar atenção.", motivo: "❌ DESCARTADA. Diretriz Amaral: 'esquecer Lopes da vida'. Rede grande, não dá atenção pra 13 unidades.", status: "descartou", visita: "", sinergia: "sem", obs: "Diretriz Amaral", investidor: "", compacto: "", corretores: "", parceria: "" },
  { id: 29, pri: "X", ordem: 29, nome: "Lopes Prime Moema", tel: "—", dist: "720m", bairro: "Moema", foco: "Rede grande", insta: "lopesprime", site: "lopesprime.com.br", creci: "—", rating: "—", avaliacoes: "—", descricao: "Av. Agami, 264. Rede Lopes — mesmo sendo 'Prime', mesma lógica.", motivo: "❌ DESCARTADA. Lopes. Amaral: 'esquecer Lopes, Fernandes Meira, Coelho da Fonseca'.", status: "descartou", visita: "", sinergia: "sem", obs: "Diretriz Amaral", investidor: "", compacto: "", corretores: "", parceria: "" },
];

const STATUS_OPTS = [
  { v: "pendente", l: "Pendente", c: "#999" },
  { v: "ligou", l: "Ligou", c: "#3B82F6" },
  { v: "agendou", l: "Agendou visita", c: "#F59E0B" },
  { v: "visitou", l: "Visitou", c: "#8B5CF6" },
  { v: "cadastrou", l: "Cadastrou ✓", c: "#10B981" },
  { v: "descartou", l: "Sem fit ✗", c: "#EF4444" },
  { v: "reserva", l: "Reserva", c: "#94A3B8" },
];

const SK = "use-imob-v3";

export default function App() {
  const [data, setData] = useState(ALL_DATA);
  const [exp, setExp] = useState(null);
  const [tab, setTab] = useState("tracker");
  const [filt, setFilt] = useState("A");
  const [ok, setOk] = useState(false);

  useEffect(() => { (async()=>{ try { const r=await window.storage.get(SK); if(r?.value) setData(JSON.parse(r.value)); } catch(e){} setOk(true); })(); }, []);
  useEffect(() => { if(!ok) return; (async()=>{ try { await window.storage.set(SK, JSON.stringify(data)); } catch(e){} })(); }, [data,ok]);

  const upd = (id,f,v) => setData(p=>p.map(i=>i.id===id?{...i,[f]:v}:i));
  const fil = data.filter(d=> {
    if(filt==="all") return d.status!=="reserva";
    if(filt==="A") return d.pri==="A" && d.status!=="reserva";
    if(filt==="B") return d.pri==="B";
    if(filt==="C") return d.pri==="C";
    if(filt==="X") return d.pri==="X";
    return true;
  }).sort((a,b)=>a.ordem-b.ordem);

  const cnt = (s) => data.filter(d=>d.status===s && d.status!=="reserva").length;
  const priE = p => p==="A"?"🟢":p==="B"?"🟡":p==="C"?"🔵":"❌";
  const priL = p => p==="A"?"Prioridade A — Ligar primeiro":p==="B"?"Prioridade B — Segunda rodada":p==="C"?"Prioridade C — Fora do raio":"Descartada";

  return (
    <div style={{ fontFamily:"'Inter',-apple-system,sans-serif", maxWidth:720, margin:"0 auto", padding:"12px", color:"#1a1a1a" }}>
      {/* Header */}
      <div style={{ marginBottom:12, paddingBottom:8, borderBottom:"2px solid #1a1a1a" }}>
        <div style={{ fontSize:10, letterSpacing:2, textTransform:"uppercase", color:"#BCBFCC" }}>use.incorporadora</div>
        <h1 style={{ fontSize:18, fontWeight:700, margin:"2px 0 0", letterSpacing:-0.5 }}>Controle de Imobiliárias</h1>
        <div style={{ fontSize:11, color:"#888", marginTop:2 }}>27 imobiliárias · Meta: 10 parceiras em 3 semanas</div>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", gap:0, marginBottom:12, borderRadius:8, overflow:"hidden", border:"1px solid #ddd" }}>
        {[["tracker","📋 Tracker"],["pesquisa","🔍 Pré-busca"],["script","📞 Script"]].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} style={{ flex:1, padding:"10px 6px", fontSize:12, fontWeight:tab===k?700:400, background:tab===k?"#1a1a1a":"#fff", color:tab===k?"#fff":"#666", border:"none", cursor:"pointer" }}>{l}</button>
        ))}
      </div>

      {/* ===== TRACKER ===== */}
      {tab==="tracker" && <>
        {/* Counters */}
        <div style={{ display:"flex", gap:5, marginBottom:10, overflowX:"auto" }}>
          {[["Pend.",cnt("pendente"),"#999"],["Ligou",cnt("ligou"),"#3B82F6"],["Agend.",cnt("agendou"),"#F59E0B"],["Visit.",cnt("visitou"),"#8B5CF6"],["Cadast.",cnt("cadastrou"),"#10B981"],["S/fit",cnt("descartou"),"#EF4444"]].map(([l,v,c])=>(
            <div key={l} style={{ textAlign:"center", padding:"5px 8px", background:c+"10", borderRadius:6, minWidth:48 }}>
              <div style={{ fontSize:18, fontWeight:700, color:c }}>{v}</div>
              <div style={{ fontSize:8, color:c, textTransform:"uppercase", letterSpacing:0.5 }}>{l}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div style={{ display:"flex", gap:4, marginBottom:10, flexWrap:"wrap" }}>
          {[["all","Todas"],["A","🟢 A — Ligar"],["B","🟡 B — Reserva"],["C","🔵 C — Fora raio"],["X","❌ Descartadas"]].map(([k,l])=>(
            <button key={k} onClick={()=>setFilt(k)} style={{ padding:"4px 10px", fontSize:11, borderRadius:20, border:filt===k?"2px solid #1a1a1a":"1px solid #ddd", background:filt===k?"#1a1a1a":"#fff", color:filt===k?"#fff":"#666", cursor:"pointer", fontWeight:filt===k?600:400 }}>{l}</button>
          ))}
        </div>

        {/* Section header */}
        {fil.length > 0 && (
          <div style={{ fontSize:10, fontWeight:600, color:"#BCBFCC", textTransform:"uppercase", letterSpacing:1, marginBottom:6, padding:"4px 0" }}>
            {filt==="all" ? `${fil.length} imobiliárias` : `${priL(filt)} (${fil.length})`}
          </div>
        )}

        {/* Cards */}
        {fil.map(item => {
          const isE = exp===item.id;
          const si = STATUS_OPTS.find(s=>s.v===item.status)||STATUS_OPTS[0];
          return (
            <div key={item.id} style={{ border:"1px solid #e5e5e5", borderRadius:10, marginBottom:6, overflow:"hidden", background:item.status==="descartou"?"#fafafa":"#fff", opacity:item.status==="descartou"?0.5:1 }}>
              <div onClick={()=>setExp(isE?null:item.id)} style={{ display:"flex", alignItems:"center", padding:"10px 12px", cursor:"pointer", gap:8 }}>
                <span style={{ fontSize:13 }}>{priE(item.pri)}</span>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:13, fontWeight:600, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{item.nome}</div>
                  <div style={{ fontSize:10, color:"#999" }}>{item.dist} · {item.bairro} · {item.foco}</div>
                </div>
                <div style={{ fontSize:9, fontWeight:600, padding:"2px 7px", borderRadius:20, background:si.c+"15", color:si.c, textTransform:"uppercase", whiteSpace:"nowrap" }}>{si.l}</div>
                <span style={{ fontSize:10, color:"#ccc", transform:isE?"rotate(180deg)":"none", transition:"0.2s" }}>▼</span>
              </div>
              {isE && (
                <div style={{ padding:"0 12px 12px", borderTop:"1px solid #f0f0f0", paddingTop:10 }}>
                  <div style={{ fontSize:11, color:"#555", background:"#f9f9f9", padding:"6px 8px", borderRadius:6, marginBottom:8, lineHeight:1.4 }}>💡 {item.motivo}</div>
                  
                  {item.tel && item.tel!=="—" && item.tel!=="Ver site" && (
                    <a href={`tel:${item.tel.replace(/[^0-9+]/g,"")}`} style={{ display:"block", background:"#1a1a1a", color:"#fff", padding:"10px", borderRadius:8, textAlign:"center", fontSize:13, fontWeight:600, textDecoration:"none", marginBottom:8 }}>📞 {item.tel}</a>
                  )}
                  {item.tel==="Ver site" && (
                    <div style={{ background:"#FEF3C7", color:"#92400E", padding:"8px", borderRadius:8, textAlign:"center", fontSize:12, marginBottom:8 }}>⚠️ Buscar telefone no site antes de ligar</div>
                  )}

                  <div style={{ display:"flex", gap:5, marginBottom:8, flexWrap:"wrap" }}>
                    {item.insta&&item.insta!=="—"&&<a href={`https://instagram.com/${item.insta}`} target="_blank" rel="noopener" style={{ padding:"6px 10px", fontSize:11, borderRadius:6, background:"#fce4ec", color:"#C2185B", textDecoration:"none", fontWeight:500 }}>📸 @{item.insta}</a>}
                    {item.site&&item.site!=="—"&&<a href={`https://${item.site}`} target="_blank" rel="noopener" style={{ padding:"6px 10px", fontSize:11, borderRadius:6, background:"#e3f2fd", color:"#1565C0", textDecoration:"none", fontWeight:500 }}>🌐 Site</a>}
                    <a href={`https://www.google.com/maps/search/${encodeURIComponent(item.nome+" "+item.bairro+" São Paulo")}`} target="_blank" rel="noopener" style={{ padding:"6px 10px", fontSize:11, borderRadius:6, background:"#e8f5e9", color:"#2E7D32", textDecoration:"none", fontWeight:500 }}>📍 Maps</a>
                  </div>

                  <div style={{ fontSize:11, color:"#555", background:"#f5f5f5", padding:8, borderRadius:6, marginBottom:8, lineHeight:1.5 }}>
                    <b>Rating:</b> {item.rating} ({item.avaliacoes} aval.) · <b>CRECI:</b> {item.creci}<br/>{item.descricao}
                  </div>

                  <div style={{ marginBottom:8 }}>
                    <div style={{ fontSize:10, color:"#999", marginBottom:4, textTransform:"uppercase", letterSpacing:0.5 }}>Status</div>
                    <div style={{ display:"flex", flexWrap:"wrap", gap:4 }}>
                      {STATUS_OPTS.filter(o=>o.v!=="reserva").map(o=>(
                        <button key={o.v} onClick={()=>upd(item.id,"status",o.v)} style={{ padding:"5px 9px", borderRadius:5, fontSize:11, cursor:"pointer", border:item.status===o.v?`2px solid ${o.c}`:"1px solid #e5e5e5", background:item.status===o.v?o.c+"15":"#fff", color:item.status===o.v?o.c:"#888", fontWeight:item.status===o.v?600:400 }}>{o.l}</button>
                      ))}
                    </div>
                  </div>

                  {["ligou","agendou","visitou","cadastrou"].includes(item.status) && (
                    <div style={{ background:"#f9f9f9", padding:10, borderRadius:8, marginBottom:8 }}>
                      <div style={{ fontSize:10, color:"#999", marginBottom:6, textTransform:"uppercase", letterSpacing:0.5 }}>Qualificação pós-ligação</div>
                      {[["investidor","Trabalha c/ investidor?","S / N / Parcial"],["compacto","Trabalha c/ compacto?","S / N / Parcial"],["corretores","Nº corretores","ex: 5"],["parceria","Aberto a parceria?","S / N / Talvez"]].map(([k,l,p])=>(
                        <div key={k} style={{ display:"flex", alignItems:"center", gap:6, marginBottom:5 }}>
                          <span style={{ fontSize:11, color:"#555", width:145, flexShrink:0 }}>{l}</span>
                          <input value={item[k]||""} onChange={e=>upd(item.id,k,e.target.value)} placeholder={p} style={{ flex:1, padding:"5px 8px", borderRadius:5, border:"1px solid #ddd", fontSize:12, fontFamily:"inherit" }}/>
                        </div>
                      ))}
                    </div>
                  )}

                  {["agendou","visitou"].includes(item.status) && (
                    <div style={{ marginBottom:8 }}>
                      <div style={{ fontSize:10, color:"#999", marginBottom:4, textTransform:"uppercase" }}>Data visita</div>
                      <input type="date" value={item.visita||""} onChange={e=>upd(item.id,"visita",e.target.value)} style={{ width:"100%", padding:"7px 8px", borderRadius:5, border:"1px solid #ddd", fontSize:12, boxSizing:"border-box" }}/>
                    </div>
                  )}

                  <div>
                    <div style={{ fontSize:10, color:"#999", marginBottom:4, textTransform:"uppercase" }}>Observações</div>
                    <textarea value={item.obs||""} onChange={e=>upd(item.id,"obs",e.target.value)} placeholder="Falou com quem? O que disse? Impressão?" rows={2} style={{ width:"100%", padding:"7px 8px", borderRadius:5, border:"1px solid #ddd", fontSize:12, resize:"vertical", fontFamily:"inherit", boxSizing:"border-box" }}/>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </>}

      {/* ===== PRÉ-BUSCA ===== */}
      {tab==="pesquisa" && (
        <div>
          <div style={{ background:"#f9f9f9", padding:12, borderRadius:8, marginBottom:12, fontSize:12, lineHeight:1.6 }}>
            <b>Checklist (5-10 min por imobiliária):</b><br/>
            📸 <b>Instagram:</b> Últimos 20 posts. Investimento? Compactos? Lançamentos?<br/>
            📍 <b>Google Maps:</b> Rating, avaliações, fotos escritório. Sem foto = red flag.<br/>
            🌐 <b>Site:</b> Tem lançamentos? Ou só usados? Faixa de preço?<br/>
            📋 <b>CRECI:</b> <a href="https://www.crecisp.gov.br/cidadao/consultas" target="_blank" rel="noopener" style={{color:"#3B82F6"}}>Consultar CRECI-SP</a>
          </div>
          {data.filter(d=>d.pri==="A"&&d.status!=="reserva").sort((a,b)=>a.ordem-b.ordem).map(item=>(
            <div key={item.id} style={{ border:"1px solid #e5e5e5", borderRadius:8, padding:12, marginBottom:8 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4 }}>
                <div style={{ fontSize:14, fontWeight:700 }}>🟢 {item.nome}</div>
                <div style={{ fontSize:10, color:"#999" }}>#{item.ordem}</div>
              </div>
              <div style={{ fontSize:11, color:"#666", marginBottom:8 }}>{item.dist} · {item.bairro} · {item.foco}</div>
              <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:8 }}>
                {item.insta&&item.insta!=="—"&&<a href={`https://instagram.com/${item.insta}`} target="_blank" rel="noopener" style={{ padding:"8px 12px", fontSize:12, borderRadius:6, background:"#fce4ec", color:"#C2185B", textDecoration:"none", fontWeight:600, flex:"1 1 auto", textAlign:"center" }}>📸 @{item.insta}</a>}
                {item.site&&item.site!=="—"&&<a href={`https://${item.site}`} target="_blank" rel="noopener" style={{ padding:"8px 12px", fontSize:12, borderRadius:6, background:"#e3f2fd", color:"#1565C0", textDecoration:"none", fontWeight:600, flex:"1 1 auto", textAlign:"center" }}>🌐 {item.site}</a>}
                <a href={`https://www.google.com/maps/search/${encodeURIComponent(item.nome+" Moema São Paulo")}`} target="_blank" rel="noopener" style={{ padding:"8px 12px", fontSize:12, borderRadius:6, background:"#e8f5e9", color:"#2E7D32", textDecoration:"none", fontWeight:600, flex:"1 1 auto", textAlign:"center" }}>📍 Google Maps</a>
              </div>
              <div style={{ fontSize:11, color:"#555", background:"#f5f5f5", padding:8, borderRadius:6, lineHeight:1.5 }}>
                <b>Rating:</b> {item.rating} ({item.avaliacoes} aval.) · <b>CRECI:</b> {item.creci}<br/>{item.descricao}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ===== SCRIPT ===== */}
      {tab==="script" && (
        <div style={{ fontSize:13, lineHeight:1.7 }}>
          <div style={{ background:"#1a1a1a", color:"#fff", padding:14, borderRadius:10, marginBottom:14 }}>
            <div style={{ fontSize:10, letterSpacing:1.5, textTransform:"uppercase", color:"#BCBFCC", marginBottom:4 }}>OBJETIVO</div>
            <div style={{ fontSize:13 }}>
              <b>Filtrar e agendar visita.</b> Não é vender.<br/>
              Descubra: investidor? compacto? nº corretores? aberto a parceria?<br/>
              <span style={{ color:"#BCBFCC" }}>3 sim → agenda · 2 sim → agenda sem prioridade · 1 ou 0 → agradece</span>
            </div>
          </div>

          <div style={{ marginBottom:14 }}>
            <div style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:1, color:"#999", marginBottom:6 }}>1. ABERTURA</div>
            <div style={{ background:"#f5f5f5", padding:14, borderRadius:8, fontSize:13, fontStyle:"italic", borderLeft:"3px solid #1a1a1a" }}>
              "Oi [nome], tudo bem? Bruno Trolezi, diretor comercial da Use Incorporadora — braço de São Paulo da Calper, incorporadora do Rio com 30 anos e 15 mil unidades.<br/><br/>
              Estamos <b>ampliando nossa rede de parceiros</b> aqui em SP. Temos um empreendimento em Moema, studios pra investidor, <b>75% já vendido</b>, e estou <b>selecionando</b> algumas imobiliárias da região.<br/><br/>
              Queria entender o perfil de vocês. Vocês trabalham com produto pra investidor? Compactos?"
            </div>
          </div>

          <div style={{ marginBottom:14 }}>
            <div style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:1, color:"#999", marginBottom:6 }}>2. PERGUNTAS (3-4, não mais)</div>
            {[
              ["Vocês trabalham mais com investidor ou com morador?","Perfil de cliente"],
              ["Qual a faixa de ticket que vocês mais trabalham?","Sinergia (R$350k-600k)"],
              ["Trabalham com lançamentos ou mais revenda?","Disposição pra produto novo"],
              ["Quantos corretores têm na equipe?","Porte e capacidade"],
              ["Já trabalharam com alguma incorporadora parceira?","Experiência com o modelo"],
            ].map(([p,m],i)=>(
              <div key={i} style={{ display:"flex", gap:8, marginBottom:8, alignItems:"flex-start" }}>
                <div style={{ background:"#1a1a1a", color:"#fff", borderRadius:"50%", width:20, height:20, display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, fontWeight:700, flexShrink:0, marginTop:2 }}>{i+1}</div>
                <div><div style={{ fontSize:13, fontWeight:500 }}>"{p}"</div><div style={{ fontSize:10, color:"#999" }}>→ {m}</div></div>
              </div>
            ))}
          </div>

          <div style={{ marginBottom:14 }}>
            <div style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:1, color:"#999", marginBottom:6 }}>3. FECHAMENTO</div>
            {[
              ["✅ TEM FIT","#10B981","#ECFDF5","Legal, [nome]. Acho que faz sentido a gente se conhecer. Posso passar aí na [quarta/quinta] pra mostrar o projeto? Uns 20 minutos, sem compromisso."],
              ["🟡 DÚVIDA","#F59E0B","#FFFBEB","Entendi. Posso te mandar um resumo por WhatsApp e aí você me diz se faz sentido a gente conversar?"],
              ["❌ SEM FIT","#EF4444","#FEF2F2","Entendi, [nome]. Talvez pra esse produto não seja a melhor sinergia, mas a Calper tem pipeline forte em SP. Quem sabe num próximo. Valeu pelo tempo."],
            ].map(([l,c,bg,t])=>(
              <div key={l} style={{ marginBottom:8 }}>
                <div style={{ fontSize:11, fontWeight:600, color:c, marginBottom:3 }}>{l}</div>
                <div style={{ background:bg, padding:12, borderRadius:8, fontSize:13, fontStyle:"italic", borderLeft:`3px solid ${c}` }}>{t}</div>
              </div>
            ))}
          </div>

          <div style={{ background:"#FFFBEB", padding:12, borderRadius:8, borderLeft:"3px solid #F59E0B" }}>
            <div style={{ fontSize:11, fontWeight:700, marginBottom:4 }}>⚡ POSTURA</div>
            <div style={{ fontSize:12 }}>
              Você está <b>selecionando parceiros</b>, não pedindo favor.<br/>
              ✅ "ampliando a rede" · "selecionando" · "75% vendido"<br/>
              ❌ Nunca: "a gente precisa vender" · "abrindo pro mercado agora" · "João vendeu quase tudo"
            </div>
          </div>
        </div>
      )}

      <div style={{ marginTop:14, padding:"8px 0", borderTop:"1px solid #eee", display:"flex", justifyContent:"space-between" }}>
        <span style={{ fontSize:10, color:"#BCBFCC" }}>Salva automaticamente</span>
        <button onClick={()=>{if(confirm("Resetar todos os dados?"))setData(ALL_DATA)}} style={{ fontSize:10, color:"#EF4444", background:"none", border:"none", cursor:"pointer", textDecoration:"underline" }}>Resetar</button>
      </div>
    </div>
  );
}
