// Ícones da família Phosphor, peso cheio.
import {
  BarbellIcon, BellRingingIcon, BicycleIcon, BookOpenTextIcon, BroomIcon, CameraIcon, CaretLeftIcon, CheckIcon, CodeIcon, CookingPotIcon, CrownIcon, DeviceMobileSlashIcon, DogIcon, EyeClosedIcon, EyeIcon, FireIcon, GearSixIcon, GuitarIcon, HandsPrayingIcon, HouseIcon, LightningIcon, LockKeyIcon,
  MoonStarsIcon, OrangeSliceIcon, PaintBrushIcon, PersonSimpleTaiChiIcon, PhoneCallIcon, PiggyBankIcon, PillIcon, PintGlassIcon, PlusIcon, PottedPlantIcon, BathtubIcon, SignOutIcon,
  SneakerMoveIcon, StorefrontIcon, StudentIcon, ToothIcon, TranslateIcon, TrashIcon, UserPlusIcon, WrenchIcon, XIcon,
} from '@phosphor-icons/react'

const CHEIOS = {
  treino: BarbellIcon, ler: BookOpenTextIcon, estudar: StudentIcon, semtela: DeviceMobileSlashIcon,
  fosforo: LightningIcon, agua: PintGlassIcon, andar: SneakerMoveIcon, bici: BicycleIcon, cachorro: DogIcon, cozinhar: CookingPotIcon, fruta: OrangeSliceIcon, dormir: MoonStarsIcon,
  respirar: PersonSimpleTaiChiIcon, rezar: HandsPrayingIcon, remedio: PillIcon, dente: ToothIcon, banho: BathtubIcon, arrumar: BroomIcon, conserto: WrenchIcon, planta: PottedPlantIcon,
  ligar: PhoneCallIcon, musica: GuitarIcon, desenhar: PaintBrushIcon, idioma: TranslateIcon, codigo: CodeIcon, dinheiro: PiggyBankIcon,
  loja: StorefrontIcon, convidar: UserPlusIcon, sair: SignOutIcon, chamar: BellRingingIcon, coroa: CrownIcon, camera: CameraIcon, fogo: FireIcon, lixo: TrashIcon, casa: HouseIcon, olho: EyeIcon, opcoes: GearSixIcon, cadeado: LockKeyIcon,
}
const FINOS = { certo: CheckIcon, fechar: XIcon, mais: PlusIcon, voltar: CaretLeftIcon, olhofechado: EyeClosedIcon }

export function Icone({ nome, tam = 24 }) {
  const Fino = FINOS[nome]
  if (Fino) return <Fino size={tam} weight="bold" aria-hidden="true" />
  const Cheio = CHEIOS[nome] ?? LightningIcon
  return <Cheio size={tam} weight="fill" aria-hidden="true" />
}

export const ATIVIDADES = [
  { icone: 'treino', texto: 'Treinar' },
  { icone: 'ler', texto: 'Ler 5 páginas' },
  { icone: 'estudar', texto: 'Estudar 1 hora' },
  { icone: 'semtela', texto: 'Uma hora sem tela' },
]
export const ICONES_LIVRES = {
  fosforo: 'raio', agua: 'copo', andar: 'tênis', bici: 'bicicleta', cachorro: 'cachorro', cozinhar: 'panela', fruta: 'fruta', dormir: 'lua',
  respirar: 'alongamento', rezar: 'mãos juntas', remedio: 'remédio', dente: 'dente', banho: 'banheira', arrumar: 'vassoura', conserto: 'ferramenta',
  planta: 'planta', ligar: 'telefone', musica: 'violão', desenhar: 'pincel', idioma: 'idiomas', codigo: 'código', dinheiro: 'cofrinho',
  treino: 'haltere', ler: 'livro',
}
