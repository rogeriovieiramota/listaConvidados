export async function obterConvidados() {
  const resposta = await fetch('/api/convidados');
  if (!resposta.ok) throw new Error('Não foi possível consultar os convidados.');
  return resposta.json();
}
