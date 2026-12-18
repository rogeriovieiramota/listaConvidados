import CabecalhoLista from './CabecalhoLista.jsx';
import LinhaConvidado from './LinhaConvidado.jsx';
export default function ListaConvidados({ convidados }) { return <div className='rolagem'><table><CabecalhoLista /><tbody>{convidados.map(convidado => <LinhaConvidado key={convidado.ID} convidado={convidado} />)}<tr className='linha-vazia' aria-hidden='true'><td colSpan='4'></td></tr></tbody></table></div>; }
