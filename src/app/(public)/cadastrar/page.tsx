import Image from 'next/image'
import Logo from '@/assets/logo.png'
import FormCadastrar from '@/components/public/home/left/auth/form-cadastrar'

export default function Cadastrar() {
  return (
    <section className="flex min-h-screen w-full items-center justify-center">
      <div className="flex w-full max-w-md flex-col items-center justify-center gap-6 p-4 text-center">
        <Image alt="Logo" src={Logo} />
        <div>
          <h1 className="text-2xl font-bold tracking-[-0.24px] text-neutral-700 dark:text-neutral-100">
            Crie sua conta
          </h1>
          <p className="text-neutral-600 dark:text-neutral-300">
            Aprenda idiomas naturalmente com frases do dia a dia
          </p>
        </div>

        <FormCadastrar />
      </div>
    </section>
  )
}
