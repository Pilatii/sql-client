# SQL Client: Um projeto para entender SQL, ORMs e TypeScript.

Este projeto não nasceu com a intenção de ser uma biblioteca, nem de competir com ORMs existentes. Ele surgiu como um experimento motivado por curiosidade e por lacunas percebidas durante o desenvolvimento de outros projetos.

Ao trabalhar em um projeto anterior focado em SQL bruto (um search engine simples), ficou evidente o quantas decisões são abstraídas por uma biblioteca. Esse contato direto com SQL me deixou curioso sobre como ORMs como o Prisma funcionam internamente e quais problemas eles resolvem.

## Escopo

Este projeto não pretende ser um ORM completo. Não há suporte a joins tipados, relações, migrações automáticas, transações, seleção parcial de colunas ou qualquer forma de introspecção do banco. Essas decisões são intencionais.

Por isso, o projeto para intencionalmente nas operações fundamentais e assume que o schema do banco é criado manualmente. Essa escolha mantém o foco no aprendizado técnico e evita que o projeto se transforme em um framework inacabado.

## Desafios técnicos encontrados

A construção manual das queries revelou uma série de problemas que normalmente passam despercebidos. Um dos primeiros desafios foi lidar corretamente com placeholders do PostgreSQL. Erros como reutilizar $1 em múltiplas cláusulas ou não alinhar corretamente o número de parâmetros com os valores fornecidos resultam em falhas.

No lado do TypeScript, o maior desafio foi manter inferência correta de tipos. O schema é definido uma única vez, e todos os tipos de entrada e saída são derivados desse schema.

Em vários pontos, o TypeScript se mostrou muito poderoso, mas também complexo. Tipos tornaram-se verbosos e em alguns casos, precisaram ser “simplificados” para melhorar a experiência de desenvolvimento.

## O papel do TypeScript no projeto

O TypeScript não é usado aqui como uma camada superficial, mas como parte central da arquitetura. O sistema de tipos garante que dados inseridos, atualizados ou filtrados estejam alinhados com o schema definido, reduzindo erros de desenvolvimento.

Ao mesmo tempo, o projeto deixa explícito que esse nível de segurança tem custo. O código de tipos é, em vários momentos, mais complexo do que o código de runtime. Isso é intencional e faz parte do aprendizado.