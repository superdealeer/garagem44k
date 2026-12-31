# Garagem 44K · Guia de prompts para veículos, variantes e cenários

Manual de produção visual da Black Edition / Spark 3.9. Os prompts abaixo foram reconstruídos a partir das artes efetivamente presentes no jogo, para produzir novas imagens com o mesmo padrão de showroom e qualidade visual. Não são uma recuperação literal das mensagens originais do gerador. Os renders são imagens 2D fotorrealistas, não malhas ou modelos 3D editáveis.

## Como usar

1. Escolha um dos prompts completos abaixo e copie todo o bloco de texto para o gerador de imagens de sua preferência.
2. Substitua apenas **`[nome_do_veiculo]`** pela marca, modelo, ano e versão exatos, e **`[cor do veiculo]`** pela cor da pintura. Por exemplo: Volkswagen Jetta GLI 350 TSI 2027 e azul metálico escuro. Não há outros campos obrigatórios a editar.
3. Se possível, anexe uma foto clara do modelo/versão ou a própria arte do Garagem 44K para preservar detalhes. Para manter exatamente a mesma geometria em outras cores, use o prompt de edição com a arte anterior anexada, e não gere um veículo novo do zero.
4. Gere primeiro o render principal quadrado. Se desejar camadas editáveis no painel, gere uma versão isolada transparente e carregue-a como imagem compacta/recorte. Selecione um dos cenários existentes; não é necessário gerá-lo novamente.
5. Para um anúncio, comunicado, evento ou capa, use os prompts panorâmicos: o carro fica na direita, e a interface do jogo insere o texto na área esquerda. Para cada evento, escolha um carro diferente caso queira evitar repetição visual.

Os prompts de fundo vazio não precisam de substituição. Os resultados de qualquer gerador podem variar; inspecione portas, faróis, rodas, proporções, ano, acessórios e recorte antes de publicar. Um modelo futuro sem referência precisa pode resultar numa interpretação conceitual.

## Referência visual real do jogo

Estas são as pranchas locais usadas pela versão atual: a primeira mostra os modelos de uso diário; a segunda, parte do showroom de prestígio. Observe que o enquadramento normalmente é quadrado, baixo, de frente em três quartos, com o veículo inteiro, acabamento brilhante, sombras de contato, piso acetinado e fundo grafite. A orientação pode variar entre os modelos antigos; para novos modelos, padronizamos a dianteira apontando para a esquerda, salvo quando editamos uma arte existente.

| Showroom de mercado | Showroom premium |
| --- | --- |
| ![Render de mercado](assets/mainstream-showroom.webp) | ![Render premium](assets/prestige-showroom.webp) |

Para gerar um veículo novo, peça **uma única imagem com um único veículo**, não uma prancha ou colagem. As pranchas 4×4 ou similares são uma estratégia de empacotamento usada no repositório, não um requisito do painel administrativo.

## 1. Seis prompts completos para render principal com fundo

Escolha o cenário pela categoria. O Showroom grafite é o padrão recomendado para manter a aparência da maioria dos carros originais.

### 1.1 — Estúdio urbano

**Indicação:** Populares, sedãs, hatches, SUVs e picapes.

![Estúdio urbano](assets/studio-street.webp)

[Baixar o fundo original](assets/studio-street.webp).

```text
Crie uma única imagem quadrada 1:1 para o catálogo automotivo de um simulador de concessionária premium, Garagem 44K Black Edition. O único veículo da cena deve ser [nome_do_veiculo], com pintura [cor do veiculo].

Render automotivo 3D fotorrealista de qualidade de publicidade de fábrica, ray tracing e materiais PBR, com proporções e geometria fiéis à marca, ano, versão, número de portas, rodas originais, pneus, grade, faróis, para-choques, retrovisores e carroceria. Se houver foto de referência anexada, mantenha exatamente as características dela. Caso não haja certeza sobre a versão, não invente modificações nem misture gerações.

Composição padronizada: veículo inteiro em três quartos dianteiros, frente apontando para a esquerda da imagem, câmera baixa na altura aproximada dos faróis, lente equivalente a 50–70 mm, perspectiva natural sem grande angular. Estacionado, rodas retas, equilíbrio visual, carro ocupando cerca de 88–92% da largura, margem de 4–6% em cada lateral, espaço livre acima do teto e abaixo dos pneus. Nenhuma parte do carro pode ser cortada. Vidros realistas, reflexos controlados, verniz da pintura, detalhes metálicos precisos, textura dos pneus e sombra de contato no piso. Render nítido de alta resolução, sem efeito de desenho, sem aparência de miniatura ou brinquedo.

Cenário: Parede de concreto arquitetônico cinza médio, larga, formada por painéis com juntas sutis e marcas de fixação, encontro da parede com piso polido aproximadamente a 62% da altura. Piso cinza acetinado, reflexo suave e difuso do veículo. Iluminação branca neutra, difusa, suave de estúdio acima e ao redor, vinheta escura muito discreta. Ambiente limpo, sem objetos, visual acessível e moderno.

O resultado é uma única imagem completa, preferencialmente 1024×1024 ou maior no mesmo formato quadrado. Sem pessoas, texto, preços, bordas, marcas-d'água, interface, colagem, divisão em quadros, placa legível ou logotipo flutuante. Não altere a pintura solicitada para se adequar à iluminação. Não acrescente acessórios não pertencentes à versão. Sem exagero de reflexos, bloom, neon, distorção ou desfocagem.
```

### 1.2 — Showroom grafite

**Indicação:** Luxo, CarPass, VIP e esportivos; padrão mais próximo das pranchas originais.

![Showroom grafite](assets/studio-premium.webp)

[Baixar o fundo original](assets/studio-premium.webp).

```text
Crie uma única imagem quadrada 1:1 para o catálogo automotivo de um simulador de concessionária premium, Garagem 44K Black Edition. O único veículo da cena deve ser [nome_do_veiculo], com pintura [cor do veiculo].

Render automotivo 3D fotorrealista de qualidade de publicidade de fábrica, ray tracing e materiais PBR, com proporções e geometria fiéis à marca, ano, versão, número de portas, rodas originais, pneus, grade, faróis, para-choques, retrovisores e carroceria. Se houver foto de referência anexada, mantenha exatamente as características dela. Caso não haja certeza sobre a versão, não invente modificações nem misture gerações.

Composição padronizada: veículo inteiro em três quartos dianteiros, frente apontando para a esquerda da imagem, câmera baixa na altura aproximada dos faróis, lente equivalente a 50–70 mm, perspectiva natural sem grande angular. Estacionado, rodas retas, equilíbrio visual, carro ocupando cerca de 88–92% da largura, margem de 4–6% em cada lateral, espaço livre acima do teto e abaixo dos pneus. Nenhuma parte do carro pode ser cortada. Vidros realistas, reflexos controlados, verniz da pintura, detalhes metálicos precisos, textura dos pneus e sombra de contato no piso. Render nítido de alta resolução, sem efeito de desenho, sem aparência de miniatura ou brinquedo.

Cenário: Showroom fechado, paredes de placas de concreto grafite profundo com juntas discretas e textura fina. Teto escuro, três spots pequenos e discretos, destaque de luz quente neutra no painel central. Piso de concreto polido escuro, com reflexo controlado sob o carro. Luz principal ampla de estúdio, contorno suave nas laterais e nas arestas. Sem janelas, decorações ou objetos. Contraste sofisticado, carro claramente iluminado.

O resultado é uma única imagem completa, preferencialmente 1024×1024 ou maior no mesmo formato quadrado. Sem pessoas, texto, preços, bordas, marcas-d'água, interface, colagem, divisão em quadros, placa legível ou logotipo flutuante. Não altere a pintura solicitada para se adequar à iluminação. Não acrescente acessórios não pertencentes à versão. Sem exagero de reflexos, bloom, neon, distorção ou desfocagem.
```

### 1.3 — Garagem de pista

**Indicação:** Esportivos, Fragmentos, tuning e Leilão.

![Garagem de pista](assets/studio-track.webp)

[Baixar o fundo original](assets/studio-track.webp).

```text
Crie uma única imagem quadrada 1:1 para o catálogo automotivo de um simulador de concessionária premium, Garagem 44K Black Edition. O único veículo da cena deve ser [nome_do_veiculo], com pintura [cor do veiculo].

Render automotivo 3D fotorrealista de qualidade de publicidade de fábrica, ray tracing e materiais PBR, com proporções e geometria fiéis à marca, ano, versão, número de portas, rodas originais, pneus, grade, faróis, para-choques, retrovisores e carroceria. Se houver foto de referência anexada, mantenha exatamente as características dela. Caso não haja certeza sobre a versão, não invente modificações nem misture gerações.

Composição padronizada: veículo inteiro em três quartos dianteiros, frente apontando para a esquerda da imagem, câmera baixa na altura aproximada dos faróis, lente equivalente a 50–70 mm, perspectiva natural sem grande angular. Estacionado, rodas retas, equilíbrio visual, carro ocupando cerca de 88–92% da largura, margem de 4–6% em cada lateral, espaço livre acima do teto e abaixo dos pneus. Nenhuma parte do carro pode ser cortada. Vidros realistas, reflexos controlados, verniz da pintura, detalhes metálicos precisos, textura dos pneus e sombra de contato no piso. Render nítido de alta resolução, sem efeito de desenho, sem aparência de miniatura ou brinquedo.

Cenário: Garagem de corrida escura, portão metálico preto de lâminas horizontais ao fundo, duas luminárias lineares brancas no teto, discreta luz vermelha arquitetônica do lado esquerdo. Piso escuro levemente úmido com reflexos vermelhos e brancos realistas. A iluminação vermelha é do cenário, não uma pintura por cima do carro. Atmosfera de motorsport premium, sem fumaça, sem sujeira excessiva, sem pessoas nem equipamentos em primeiro plano.

O resultado é uma única imagem completa, preferencialmente 1024×1024 ou maior no mesmo formato quadrado. Sem pessoas, texto, preços, bordas, marcas-d'água, interface, colagem, divisão em quadros, placa legível ou logotipo flutuante. Não altere a pintura solicitada para se adequar à iluminação. Não acrescente acessórios não pertencentes à versão. Sem exagero de reflexos, bloom, neon, distorção ou desfocagem.
```

### 1.4 — Oficina clássica

**Indicação:** Clássicos e Coleção.

![Oficina clássica](assets/studio-heritage.webp)

[Baixar o fundo original](assets/studio-heritage.webp).

```text
Crie uma única imagem quadrada 1:1 para o catálogo automotivo de um simulador de concessionária premium, Garagem 44K Black Edition. O único veículo da cena deve ser [nome_do_veiculo], com pintura [cor do veiculo].

Render automotivo 3D fotorrealista de qualidade de publicidade de fábrica, ray tracing e materiais PBR, com proporções e geometria fiéis à marca, ano, versão, número de portas, rodas originais, pneus, grade, faróis, para-choques, retrovisores e carroceria. Se houver foto de referência anexada, mantenha exatamente as características dela. Caso não haja certeza sobre a versão, não invente modificações nem misture gerações.

Composição padronizada: veículo inteiro em três quartos dianteiros, frente apontando para a esquerda da imagem, câmera baixa na altura aproximada dos faróis, lente equivalente a 50–70 mm, perspectiva natural sem grande angular. Estacionado, rodas retas, equilíbrio visual, carro ocupando cerca de 88–92% da largura, margem de 4–6% em cada lateral, espaço livre acima do teto e abaixo dos pneus. Nenhuma parte do carro pode ser cortada. Vidros realistas, reflexos controlados, verniz da pintura, detalhes metálicos precisos, textura dos pneus e sombra de contato no piso. Render nítido de alta resolução, sem efeito de desenho, sem aparência de miniatura ou brinquedo.

Cenário: Oficina de exposição de carros históricos, parede envelhecida em concreto marrom acinzentado, com discretas juntas e pátina natural, três fachos de luz âmbar quente de cima para baixo. Piso de concreto acetinado em cinza quente, raras fissuras finas e reflexos suaves. Sensação nostálgica e de acervo bem preservado, sem ferramentas ou objetos adicionais. Luz neutra sobre a carroceria para manter a cor real.

O resultado é uma única imagem completa, preferencialmente 1024×1024 ou maior no mesmo formato quadrado. Sem pessoas, texto, preços, bordas, marcas-d'água, interface, colagem, divisão em quadros, placa legível ou logotipo flutuante. Não altere a pintura solicitada para se adequar à iluminação. Não acrescente acessórios não pertencentes à versão. Sem exagero de reflexos, bloom, neon, distorção ou desfocagem.
```

### 1.5 — Galeria de luxo

**Indicação:** Supercoleção, Luxo, Coleção e artigos premium.

![Galeria de luxo](assets/studio-museum.webp)

[Baixar o fundo original](assets/studio-museum.webp).

```text
Crie uma única imagem quadrada 1:1 para o catálogo automotivo de um simulador de concessionária premium, Garagem 44K Black Edition. O único veículo da cena deve ser [nome_do_veiculo], com pintura [cor do veiculo].

Render automotivo 3D fotorrealista de qualidade de publicidade de fábrica, ray tracing e materiais PBR, com proporções e geometria fiéis à marca, ano, versão, número de portas, rodas originais, pneus, grade, faróis, para-choques, retrovisores e carroceria. Se houver foto de referência anexada, mantenha exatamente as características dela. Caso não haja certeza sobre a versão, não invente modificações nem misture gerações.

Composição padronizada: veículo inteiro em três quartos dianteiros, frente apontando para a esquerda da imagem, câmera baixa na altura aproximada dos faróis, lente equivalente a 50–70 mm, perspectiva natural sem grande angular. Estacionado, rodas retas, equilíbrio visual, carro ocupando cerca de 88–92% da largura, margem de 4–6% em cada lateral, espaço livre acima do teto e abaixo dos pneus. Nenhuma parte do carro pode ser cortada. Vidros realistas, reflexos controlados, verniz da pintura, detalhes metálicos precisos, textura dos pneus e sombra de contato no piso. Render nítido de alta resolução, sem efeito de desenho, sem aparência de miniatura ou brinquedo.

Cenário: Galeria automotiva privada em mármore preto com veios dourados e discretas molduras de latão, iluminação indireta quente embutida no teto, duas linhas verticais de luz dourada nas laterais e piso de mármore escuro polido. Reflexo elegante do veículo no piso, sem brilho espelhado excessivo. Espaço arquitetônico exclusivo, luxuoso, vazio, com exposição do carro em nível do chão. Luz principal suave e neutra mantém a cor solicitada.

O resultado é uma única imagem completa, preferencialmente 1024×1024 ou maior no mesmo formato quadrado. Sem pessoas, texto, preços, bordas, marcas-d'água, interface, colagem, divisão em quadros, placa legível ou logotipo flutuante. Não altere a pintura solicitada para se adequar à iluminação. Não acrescente acessórios não pertencentes à versão. Sem exagero de reflexos, bloom, neon, distorção ou desfocagem.
```

### 1.6 — Estúdio futurista

**Indicação:** Elétricos, híbridos, CarPass, VIP e esportivos modernos.

![Estúdio futurista](assets/studio-electric.webp)

[Baixar o fundo original](assets/studio-electric.webp).

```text
Crie uma única imagem quadrada 1:1 para o catálogo automotivo de um simulador de concessionária premium, Garagem 44K Black Edition. O único veículo da cena deve ser [nome_do_veiculo], com pintura [cor do veiculo].

Render automotivo 3D fotorrealista de qualidade de publicidade de fábrica, ray tracing e materiais PBR, com proporções e geometria fiéis à marca, ano, versão, número de portas, rodas originais, pneus, grade, faróis, para-choques, retrovisores e carroceria. Se houver foto de referência anexada, mantenha exatamente as características dela. Caso não haja certeza sobre a versão, não invente modificações nem misture gerações.

Composição padronizada: veículo inteiro em três quartos dianteiros, frente apontando para a esquerda da imagem, câmera baixa na altura aproximada dos faróis, lente equivalente a 50–70 mm, perspectiva natural sem grande angular. Estacionado, rodas retas, equilíbrio visual, carro ocupando cerca de 88–92% da largura, margem de 4–6% em cada lateral, espaço livre acima do teto e abaixo dos pneus. Nenhuma parte do carro pode ser cortada. Vidros realistas, reflexos controlados, verniz da pintura, detalhes metálicos precisos, textura dos pneus e sombra de contato no piso. Render nítido de alta resolução, sem efeito de desenho, sem aparência de miniatura ou brinquedo.

Cenário: Estúdio contemporâneo de tecnologia, parede de painéis azul-grafite quase pretos, iluminação LED ciano linear no topo e nas extremidades laterais, luzes brancas de estúdio proporcionando leitura perfeita do veículo. Piso polido azul-escuro com reflexos delicados do LED. Clima futurista sofisticado, não cyberpunk, sem hologramas ou objetos extras. Não tingir a carroceria de azul se outra cor foi solicitada.

O resultado é uma única imagem completa, preferencialmente 1024×1024 ou maior no mesmo formato quadrado. Sem pessoas, texto, preços, bordas, marcas-d'água, interface, colagem, divisão em quadros, placa legível ou logotipo flutuante. Não altere a pintura solicitada para se adequar à iluminação. Não acrescente acessórios não pertencentes à versão. Sem exagero de reflexos, bloom, neon, distorção ou desfocagem.
```

## 2. Render separado com fundo transparente

Use para as miniaturas e balões, modelo favorito em negociação, campanhas, comunicados, eventos, ou para compor a imagem principal com qualquer cenário no painel. Se já existir a arte principal, anexe-a ao gerador como referência. A transparência deve ser real, não um fundo branco ou uma grade desenhada. O arquivo final deve conter canal alfa.

```text
Gere um único render automotivo 3D fotorrealista isolado de [nome_do_veiculo], com pintura [cor do veiculo], para a biblioteca de objetos do Garagem 44K Black Edition. Utilize a imagem do veículo anexada, quando houver, como referência principal de geometria, proporções, versão, número de portas, rodas, pneus, grade, faróis, retrovisores, acessórios de fábrica e acabamento. Preserve a vista original se a referência já for um render do jogo.

Sem referência anterior, use a câmera de catálogo em três quartos dianteiros, dianteira voltada para a esquerda, câmera baixa na altura dos faróis e lente equivalente de 50–70 mm. Mantenha o carro inteiro, centralizado, ocupando 88–92% da largura de uma tela quadrada 1:1 de 1024×1024 pixels, com margem ao redor e espaço abaixo das rodas. Rodas retas. Materiais PBR, acabamento premium de publicidade automotiva, luz de estúdio neutra, reflexos suaves no verniz e contorno perfeito de pneus e peças.

ENTREGA: PNG ou WebP com canal alfa verdadeiro, fundo 100% transparente. Não renderize parede, chão, cenário, fundo branco, fundo preto, padrão quadriculado, sombra retangular, margem colorida ou reflexo de piso. Se necessário, inclua somente uma sombra de contato curta, suave e semitransparente sob os pneus, sem artefatos. As bordas precisam ficar limpas, inclusive retrovisores, antenas e vãos. Sem pessoas, placas legíveis, texto, marcas-d'água, recortes, colagem ou objetos adicionais. Não aplicar filtros de cor sobre a imagem inteira: a cor solicitada pertence apenas à pintura da carroceria.
```

## 3. Mesmo veículo em qualquer outra cor (sem filtro artificial)

Cada vez que desejar uma nova cor, anexe a arte que já foi aprovada e use um destes prompts. A versão 3.9 não aplica filtros CSS de cor: o resultado é uma imagem própria para a variante. É possível usar a mesma imagem original como base de cada edição para evitar que pequenas mudanças se acumulem.

### 3.1 — Repintura da arte principal com fundo

```text
EDITE a imagem anexada; não gere outro carro. Na imagem existe [nome_do_veiculo]. Altere somente a tinta e o verniz das superfícies originalmente pintadas da carroceria para [cor do veiculo], com acabamento automotivo fotorrealista de fábrica. Mantenha o mesmo tipo de acabamento da tinta original, reconstruindo exclusivamente os reflexos e realces que dependem da nova cor.

Preserve rigorosamente tudo o mais: a geometria, o ano/versão, o número de portas, capô, linhas de carroceria, grade, faróis, emblemas, detalhes cromados, fibras de carbono, aerofólio, para-choques, rodas, pneus, vidros, interior, pose, ângulo da câmera, lente, perspectiva, proporções, posição e escala do carro. Não modifique a arquitetura, iluminação, piso, reflexos ambientais, sombras de contato, fundo, recorte, dimensão ou enquadramento. Atualize apenas a contribuição da nova pintura para os reflexos naturais no carro e no piso próximo.

O resultado precisa parecer a mesma fotografia/render 3D, com a mesma composição e iluminação, mas com a carroceria fisicamente repintada, não um filtro global de tonalização. Preserve o contraste dos materiais não pintados e a nitidez original. Veículo inteiro, sem texto, bordas, colagens, watermark, acessórios inventados ou novas peças. Entregue uma imagem única no mesmo formato quadrado e na mesma proporção da referência.
```

### 3.2 — Repintura da versão com canal alfa

```text
EDITE o render transparente anexado de [nome_do_veiculo]. Refaça apenas a pintura automotiva da carroceria na cor [cor do veiculo], preservando rigorosamente geometria, modelo, versão, ano, portas, rodas, pneus, faróis, grade, detalhes cromados, vidros, carbono, retrovisores, pose, escala, perspectiva, iluminação e enquadramento. Ajuste unicamente os reflexos e a resposta física do verniz que dependem da nova cor.

O fundo deve continuar 100% transparente, com o mesmo canal alfa e bordas limpas, sem quadriculado desenhado, fundo branco ou preto, nova sombra de piso ou qualquer cenário. Não recolorir pneus, vidros, emblemas, cromados, rodas ou outras partes não pintadas. Sem filtro CSS ou tingimento global. Entregar PNG ou WebP com alfa real, na mesma dimensão, sem alterar escala ou posição. Nenhum texto, logotipo flutuante, colagem ou marca-d'água. O resultado deve ser perfeitamente compatível com a mesma biblioteca de fundos do Garagem 44K.
```

### 3.3 — Variante real de carroceria ou acabamento

Use este bloco quando a versão tiver outra carroceria, grade, portas ou acabamento. Anexe uma referência **da versão desejada**, não apenas da versão principal. No nome do veículo inclua a versão completa.

```text
Crie um render automotivo 3D fotorrealista para o Garagem 44K Black Edition do modelo exato [nome_do_veiculo], pintura [cor do veiculo]. Use a referência da versão desejada para reproduzir suas diferenças reais de carroceria, número de portas, faróis, grade, para-choques, capô, rodas e acessórios. Se houver também o render do modelo principal, use-o exclusivamente como referência de enquadramento, escala, luz, posição, ambiente e identidade visual; não copie a geometria errada.

O veículo precisa ser uma variante independente e reconhecível, sem misturar componentes de gerações distintas. Caso a versão mude apenas o motor ou câmbio e não tenha diferenças externas, preserve a aparência externa; os dados mecânicos serão diferenciados na ficha do jogo. Não invente kits, aerofólios, emblemas ou modificações.

Render quadrado 1:1, veículo inteiro em três quartos dianteiros, câmera baixa com lente de 50–70 mm, dianteira para a esquerda ou conforme a arte principal anexada, carro ocupando 88–92% da largura. Showroom grafite de painéis de concreto escuro, spots suaves de teto e piso escuro polido com reflexão contida. Luz neutra de estúdio, materiais PBR, nitidez e nível de detalhe de publicidade automotiva. Margens livres, sem cortar pneus ou carroceria. Sem texto, colagem, moldura, pessoas, marca-d'água, interface, filtros artificiais ou outro veículo. Entregue uma imagem única, 1024×1024 ou maior.
```

## 4. Fundos vazios — recriar a biblioteca de seis cenários

A biblioteca original já está no repositório e no painel. Os seis arquivos existentes medem 510×510 px em WebP. Baixe diretamente quando quiser os mesmos pixels, ou gere um cenário novo do mesmo estilo com os prompts abaixo. Nenhuma variável precisa ser preenchida; estes prompts produzem **somente o ambiente**, pronto para receber um carro ou colecionável transparente.

### 4.1 — Fundo Estúdio urbano

[Arte original](assets/studio-street.webp).

```text
Crie exclusivamente um fundo de estúdio fotográfico automotivo vazio para o Garagem 44K Black Edition. Render arquitetônico 3D fotorrealista de alta qualidade, formato quadrado 1:1, 1024×1024 pixels. Concreto cinza em painéis com pequenas marcas circulares de fixação, luz fotográfica branca difusa, piso contínuo cinza acetinado e leve vinheta.

Câmera fixa, frontal e baixa, com perspectiva natural de lente 50–70 mm, ponto de vista central, paredes verticais, horizonte do piso aproximadamente a 58–62% da altura. Piso ocupando a faixa inferior; área central totalmente livre para posicionar posteriormente o render de um carro. Texturas PBR, iluminação coerente e contraste controlado. O cenário deve combinar com o estilo de showroom realista do jogo. Sem carro ou qualquer veículo, sem produto, sem pessoa, sem pedestal, sem ferramentas, sem texto, marcas-d'água ou moldura. Sem sombra ou reflexo de um objeto inexistente. Entregue somente o ambiente vazio em uma imagem única.
```

### 4.2 — Fundo Showroom grafite

[Arte original](assets/studio-premium.webp).

```text
Crie exclusivamente um fundo de estúdio fotográfico automotivo vazio para o Garagem 44K Black Edition. Render arquitetônico 3D fotorrealista de alta qualidade, formato quadrado 1:1, 1024×1024 pixels. Painéis de concreto grafite escuro, três focos discretos de teto (o central mais quente), piso escuro polido com reflexos naturais e arquitetura minimalista.

Câmera fixa, frontal e baixa, com perspectiva natural de lente 50–70 mm, ponto de vista central, paredes verticais, horizonte do piso aproximadamente a 58–62% da altura. Piso ocupando a faixa inferior; área central totalmente livre para posicionar posteriormente o render de um carro. Texturas PBR, iluminação coerente e contraste controlado. O cenário deve combinar com o estilo de showroom realista do jogo. Sem carro ou qualquer veículo, sem produto, sem pessoa, sem pedestal, sem ferramentas, sem texto, marcas-d'água ou moldura. Sem sombra ou reflexo de um objeto inexistente. Entregue somente o ambiente vazio em uma imagem única.
```

### 4.3 — Fundo Garagem de pista

[Arte original](assets/studio-track.webp).

```text
Crie exclusivamente um fundo de estúdio fotográfico automotivo vazio para o Garagem 44K Black Edition. Render arquitetônico 3D fotorrealista de alta qualidade, formato quadrado 1:1, 1024×1024 pixels. Portão de aço preto corrugado horizontalmente, teto de vigas escuras, duas luminárias lineares brancas e luz vermelha lateral esquerda; piso negro com brilho de umidade.

Câmera fixa, frontal e baixa, com perspectiva natural de lente 50–70 mm, ponto de vista central, paredes verticais, horizonte do piso aproximadamente a 58–62% da altura. Piso ocupando a faixa inferior; área central totalmente livre para posicionar posteriormente o render de um carro. Texturas PBR, iluminação coerente e contraste controlado. O cenário deve combinar com o estilo de showroom realista do jogo. Sem carro ou qualquer veículo, sem produto, sem pessoa, sem pedestal, sem ferramentas, sem texto, marcas-d'água ou moldura. Sem sombra ou reflexo de um objeto inexistente. Entregue somente o ambiente vazio em uma imagem única.
```

### 4.4 — Fundo Oficina clássica

[Arte original](assets/studio-heritage.webp).

```text
Crie exclusivamente um fundo de estúdio fotográfico automotivo vazio para o Garagem 44K Black Edition. Render arquitetônico 3D fotorrealista de alta qualidade, formato quadrado 1:1, 1024×1024 pixels. Parede de concreto antigo marrom-grafite com pátina e fissuras sutis, focos âmbar de teto, piso de concreto antigo limpo e polido, textura realista.

Câmera fixa, frontal e baixa, com perspectiva natural de lente 50–70 mm, ponto de vista central, paredes verticais, horizonte do piso aproximadamente a 58–62% da altura. Piso ocupando a faixa inferior; área central totalmente livre para posicionar posteriormente o render de um carro. Texturas PBR, iluminação coerente e contraste controlado. O cenário deve combinar com o estilo de showroom realista do jogo. Sem carro ou qualquer veículo, sem produto, sem pessoa, sem pedestal, sem ferramentas, sem texto, marcas-d'água ou moldura. Sem sombra ou reflexo de um objeto inexistente. Entregue somente o ambiente vazio em uma imagem única.
```

### 4.5 — Fundo Galeria de luxo

[Arte original](assets/studio-museum.webp).

```text
Crie exclusivamente um fundo de estúdio fotográfico automotivo vazio para o Garagem 44K Black Edition. Render arquitetônico 3D fotorrealista de alta qualidade, formato quadrado 1:1, 1024×1024 pixels. Mármore preto com veios dourados naturais, molduras finas de latão, luz quente indireta em teto e linhas verticais laterais, piso de mármore polido, galeria privada minimalista.

Câmera fixa, frontal e baixa, com perspectiva natural de lente 50–70 mm, ponto de vista central, paredes verticais, horizonte do piso aproximadamente a 58–62% da altura. Piso ocupando a faixa inferior; área central totalmente livre para posicionar posteriormente o render de um carro. Texturas PBR, iluminação coerente e contraste controlado. O cenário deve combinar com o estilo de showroom realista do jogo. Sem carro ou qualquer veículo, sem produto, sem pessoa, sem pedestal, sem ferramentas, sem texto, marcas-d'água ou moldura. Sem sombra ou reflexo de um objeto inexistente. Entregue somente o ambiente vazio em uma imagem única.
```

### 4.6 — Fundo Estúdio futurista

[Arte original](assets/studio-electric.webp).

```text
Crie exclusivamente um fundo de estúdio fotográfico automotivo vazio para o Garagem 44K Black Edition. Render arquitetônico 3D fotorrealista de alta qualidade, formato quadrado 1:1, 1024×1024 pixels. Painéis azul-grafite, LEDs ciano lineares nas laterais e na junção do teto, piso azul-escuro acetinado e reflexos discretos. Minimalismo tecnológico, sem hologramas.

Câmera fixa, frontal e baixa, com perspectiva natural de lente 50–70 mm, ponto de vista central, paredes verticais, horizonte do piso aproximadamente a 58–62% da altura. Piso ocupando a faixa inferior; área central totalmente livre para posicionar posteriormente o render de um carro. Texturas PBR, iluminação coerente e contraste controlado. O cenário deve combinar com o estilo de showroom realista do jogo. Sem carro ou qualquer veículo, sem produto, sem pessoa, sem pedestal, sem ferramentas, sem texto, marcas-d'água ou moldura. Sem sombra ou reflexo de um objeto inexistente. Entregue somente o ambiente vazio em uma imagem única.
```

## 5. Capas cinematográficas — eventos, avisos e balões grandes

As seis capas originais medem 883×291 px (aproximadamente 3:1). Use a mesma composição nas novas divulgações: faixa esquerda escura livre para títulos e contagem regressiva, veículo em destaque à direita, iluminação cinematográfica. Os prompts pedem **um veículo principal**; as capas antigas às vezes têm mais de um carro, mas essa escolha torna cada evento único e o texto mais legível. Não peça ao gerador para escrever o título: o jogo o renderiza em HTML.

Se quiser usar uma capa que já existe, basta selecionar a arte correspondente na biblioteca. Os prompts abaixo recriam o estilo e permitem colocar qualquer veículo/cor escolhidos.

### 5.1 — Concessionária noturna

![Concessionária noturna](assets/hero-sales.webp)

[Baixar capa original](assets/hero-sales.webp).

```text
Crie uma capa panorâmica cinematográfica para um evento ou comunicado do Garagem 44K Black Edition. Veículo principal: [nome_do_veiculo], pintura [cor do veiculo]. Render automotivo 3D fotorrealista de qualidade publicitária, geometria fiel ao modelo e à versão; preserve as características da referência se anexada. Materiais PBR, verniz, faróis, pneus, reflexos e sombras realistas.

Cenário: Exterior de uma concessionária moderna de luxo ao anoitecer, grandes painéis de vidro com luz interna quente, arquitetura contemporânea, piso de pedra molhado refletindo as luzes, tons grafite e dourado. O carro é estacionado do lado direito, em destaque de exposição.

Formato horizontal extralargo 3:1, preferencialmente 1536×512 ou maior. Composição assimétrica planejada para sobreposição posterior de título e botões: reservar os 40–45% esquerdos praticamente vazios, escuros em azul-preto/grafite, com gradiente suave que se dissolve no cenário à direita. Posicionar o veículo inteiro nos 55–60% direitos, vista três quartos dianteira, câmera baixa, lente natural, margens de segurança nas quatro bordas, sem cortar pneus, teto ou para-choques. Iluminação cinematográfica realista e sofisticada, sem esconder a carroceria, contraste de dourado/azul conforme o ambiente. Área esquerda sem objeto, texto ou pontos de luz intensos. Não adicionar outros veículos, pessoas, marcas-d'água, cartazes, letras, números, placas legíveis, molduras, logotipos flutuantes ou interface. Entregar somente a arte final, nítida, com fundo preenchendo toda a tela.
```

### 5.2 — Showroom de supercarros

![Showroom de supercarros](assets/hero-market.webp)

[Baixar capa original](assets/hero-market.webp).

```text
Crie uma capa panorâmica cinematográfica para um evento ou comunicado do Garagem 44K Black Edition. Veículo principal: [nome_do_veiculo], pintura [cor do veiculo]. Render automotivo 3D fotorrealista de qualidade publicitária, geometria fiel ao modelo e à versão; preserve as características da referência se anexada. Materiais PBR, verniz, faróis, pneus, reflexos e sombras realistas.

Cenário: Amplo salão premium à noite, pé-direito alto, paredes de vidro escuro, iluminação dourada em anéis suspensos, piso polido, detalhes modernos e atmosfera de supercarros de alto padrão. O carro em destaque deve ser a única estrela do salão.

Formato horizontal extralargo 3:1, preferencialmente 1536×512 ou maior. Composição assimétrica planejada para sobreposição posterior de título e botões: reservar os 40–45% esquerdos praticamente vazios, escuros em azul-preto/grafite, com gradiente suave que se dissolve no cenário à direita. Posicionar o veículo inteiro nos 55–60% direitos, vista três quartos dianteira, câmera baixa, lente natural, margens de segurança nas quatro bordas, sem cortar pneus, teto ou para-choques. Iluminação cinematográfica realista e sofisticada, sem esconder a carroceria, contraste de dourado/azul conforme o ambiente. Área esquerda sem objeto, texto ou pontos de luz intensos. Não adicionar outros veículos, pessoas, marcas-d'água, cartazes, letras, números, placas legíveis, molduras, logotipos flutuantes ou interface. Entregar somente a arte final, nítida, com fundo preenchendo toda a tela.
```

### 5.3 — Leilão de clássicos

![Leilão de clássicos](assets/hero-auction.webp)

[Baixar capa original](assets/hero-auction.webp).

```text
Crie uma capa panorâmica cinematográfica para um evento ou comunicado do Garagem 44K Black Edition. Veículo principal: [nome_do_veiculo], pintura [cor do veiculo]. Render automotivo 3D fotorrealista de qualidade publicitária, geometria fiel ao modelo e à versão; preserve as características da referência se anexada. Materiais PBR, verniz, faróis, pneus, reflexos e sombras realistas.

Cenário: Palco de leilão elegante, fundo de teatro escuro, estrutura discreta de iluminação cênica, fachos quentes sobre plataforma circular preta com borda dourada, cordões de isolamento discretos ao fundo. O veículo ocupa a parte direita sobre a plataforma; sem público.

Formato horizontal extralargo 3:1, preferencialmente 1536×512 ou maior. Composição assimétrica planejada para sobreposição posterior de título e botões: reservar os 40–45% esquerdos praticamente vazios, escuros em azul-preto/grafite, com gradiente suave que se dissolve no cenário à direita. Posicionar o veículo inteiro nos 55–60% direitos, vista três quartos dianteira, câmera baixa, lente natural, margens de segurança nas quatro bordas, sem cortar pneus, teto ou para-choques. Iluminação cinematográfica realista e sofisticada, sem esconder a carroceria, contraste de dourado/azul conforme o ambiente. Área esquerda sem objeto, texto ou pontos de luz intensos. Não adicionar outros veículos, pessoas, marcas-d'água, cartazes, letras, números, placas legíveis, molduras, logotipos flutuantes ou interface. Entregar somente a arte final, nítida, com fundo preenchendo toda a tela.
```

### 5.4 — Clube executivo

![Clube executivo](assets/hero-club.webp)

[Baixar capa original](assets/hero-club.webp).

```text
Crie uma capa panorâmica cinematográfica para um evento ou comunicado do Garagem 44K Black Edition. Veículo principal: [nome_do_veiculo], pintura [cor do veiculo]. Render automotivo 3D fotorrealista de qualidade publicitária, geometria fiel ao modelo e à versão; preserve as características da referência se anexada. Materiais PBR, verniz, faróis, pneus, reflexos e sombras realistas.

Cenário: Clube executivo automotivo privado, paredes em mármore preto com veios dourados, luminárias de decoração sofisticadas, piso escuro brilhante, colunas e detalhes de latão. O veículo aparece em área VIP reservada à direita.

Formato horizontal extralargo 3:1, preferencialmente 1536×512 ou maior. Composição assimétrica planejada para sobreposição posterior de título e botões: reservar os 40–45% esquerdos praticamente vazios, escuros em azul-preto/grafite, com gradiente suave que se dissolve no cenário à direita. Posicionar o veículo inteiro nos 55–60% direitos, vista três quartos dianteira, câmera baixa, lente natural, margens de segurança nas quatro bordas, sem cortar pneus, teto ou para-choques. Iluminação cinematográfica realista e sofisticada, sem esconder a carroceria, contraste de dourado/azul conforme o ambiente. Área esquerda sem objeto, texto ou pontos de luz intensos. Não adicionar outros veículos, pessoas, marcas-d'água, cartazes, letras, números, placas legíveis, molduras, logotipos flutuantes ou interface. Entregar somente a arte final, nítida, com fundo preenchendo toda a tela.
```

### 5.5 — Circuito noturno

![Circuito noturno](assets/hero-events.webp)

[Baixar capa original](assets/hero-events.webp).

```text
Crie uma capa panorâmica cinematográfica para um evento ou comunicado do Garagem 44K Black Edition. Veículo principal: [nome_do_veiculo], pintura [cor do veiculo]. Render automotivo 3D fotorrealista de qualidade publicitária, geometria fiel ao modelo e à versão; preserve as características da referência se anexada. Materiais PBR, verniz, faróis, pneus, reflexos e sombras realistas.

Cenário: Paddock e linha de boxes de um circuito de corrida à noite, arquitetura de pit lane, luzes brancas de autódromo, asfalto escuro ligeiramente úmido com reflexos. Carro parado em destaque à direita, sensação de evento esportivo premium, sem multidão e sem fumaça.

Formato horizontal extralargo 3:1, preferencialmente 1536×512 ou maior. Composição assimétrica planejada para sobreposição posterior de título e botões: reservar os 40–45% esquerdos praticamente vazios, escuros em azul-preto/grafite, com gradiente suave que se dissolve no cenário à direita. Posicionar o veículo inteiro nos 55–60% direitos, vista três quartos dianteira, câmera baixa, lente natural, margens de segurança nas quatro bordas, sem cortar pneus, teto ou para-choques. Iluminação cinematográfica realista e sofisticada, sem esconder a carroceria, contraste de dourado/azul conforme o ambiente. Área esquerda sem objeto, texto ou pontos de luz intensos. Não adicionar outros veículos, pessoas, marcas-d'água, cartazes, letras, números, placas legíveis, molduras, logotipos flutuantes ou interface. Entregar somente a arte final, nítida, com fundo preenchendo toda a tela.
```

### 5.6 — Galeria de campeões

![Galeria de campeões](assets/hero-rank.webp)

[Baixar capa original](assets/hero-rank.webp).

```text
Crie uma capa panorâmica cinematográfica para um evento ou comunicado do Garagem 44K Black Edition. Veículo principal: [nome_do_veiculo], pintura [cor do veiculo]. Render automotivo 3D fotorrealista de qualidade publicitária, geometria fiel ao modelo e à versão; preserve as características da referência se anexada. Materiais PBR, verniz, faróis, pneus, reflexos e sombras realistas.

Cenário: Galeria de troféus automotivos contemporânea, salão elegante com painéis verticais metálicos escuros e faixas de luz dourada, piso preto polido delimitado por fino círculo dourado de exposição. Veículo em destaque à direita como campeão da temporada.

Formato horizontal extralargo 3:1, preferencialmente 1536×512 ou maior. Composição assimétrica planejada para sobreposição posterior de título e botões: reservar os 40–45% esquerdos praticamente vazios, escuros em azul-preto/grafite, com gradiente suave que se dissolve no cenário à direita. Posicionar o veículo inteiro nos 55–60% direitos, vista três quartos dianteira, câmera baixa, lente natural, margens de segurança nas quatro bordas, sem cortar pneus, teto ou para-choques. Iluminação cinematográfica realista e sofisticada, sem esconder a carroceria, contraste de dourado/azul conforme o ambiente. Área esquerda sem objeto, texto ou pontos de luz intensos. Não adicionar outros veículos, pessoas, marcas-d'água, cartazes, letras, números, placas legíveis, molduras, logotipos flutuantes ou interface. Entregar somente a arte final, nítida, com fundo preenchendo toda a tela.
```

### 5.7 — Capa de lançamento usando o render que já está no catálogo

Use esta opção para manter a identidade visual exata do veículo em uma campanha, e não acabar divulgando uma versão diferente. Anexe o render existente.

```text
Crie uma única capa panorâmica premium 3:1 para o lançamento de [nome_do_veiculo], com pintura [cor do veiculo], usando o render anexado como fonte visual principal. Preserve o mesmo carro, geometria, versão, cor, número de portas, rodas, acessórios, silhueta e iluminação coerente. Não redesenhe ou substitua componentes. Integre o carro à direita de um grande showroom preto-grafite elegante, com piso polido e sombra de contato física, luzes suaves de estúdio e discreto contorno dourado.

Componha 40–45% da imagem à esquerda inteiramente livres, escuros em azul-preto profundo, com gradiente que se funda suavemente ao ambiente da direita. Faça o veículo aparecer inteiro, grande e em três quartos dianteiros, sem ultrapassar a borda. Resultado cinematográfico fotorrealista em 1536×512 px ou proporção equivalente. Sem pessoas, letras, título, data, contador, botões, preço, texto, moldura, colagem ou watermark; todo o texto será inserido depois pela interface do jogo. Preserve a identidade visual do render original e mostre o carro com brilho e contraste realistas.
```

## 6. Uso em colecionáveis e padronização de arquivos

Os mesmos estilos podem ser usados para colecionáveis: no campo `[nome_do_veiculo]`, escreva o nome exato do iate, aeronave ou objeto de coleção; no campo `[cor do veiculo]`, escreva seu material/acabamento (por exemplo, aço polido). Para objetos que não são carros, use o prompt específico abaixo, que mantém exatamente os mesmos dois campos de edição.

### 6.1 — Colecionável isolado para camadas

```text
Crie um render tridimensional fotorrealista de acervo premium para o Garagem 44K do item [nome_do_veiculo], com cor ou acabamento [cor do veiculo]. Preserve as formas e materiais reais do item identificado, usando a referência anexada se disponível. Apresente o objeto inteiro, de frente em três quartos, ligeiramente acima ou na altura natural de visualização, com perspectiva de 50–70 mm e escala consistente no quadro. Materiais PBR em alta definição, detalhes precisos, acabamento de catálogo de coleção de luxo, luz neutra de estúdio suave e reflexos realistas.

Composição quadrada 1:1, 1024×1024 pixels ou maior, objeto centralizado com margens livres em todos os lados, sem cortar nenhuma parte. PNG ou WebP com canal alfa verdadeiro; fundo completamente transparente, sem grade simulada, sem chão, sem pedestal, sem cenário, sem outros objetos. Preserve arestas, partes vazadas e detalhes finos. Sem textos, pessoas, marcas-d'água, cartazes ou moldura. Entregue uma única imagem do item isolado, pronta para compor em uma galeria de luxo independente.
```

### 6.2 — Colecionável com galeria de luxo

```text
Crie uma única imagem de catálogo 3D fotorrealista para o Garagem 44K Black Edition, com o item colecionável [nome_do_veiculo] na cor ou acabamento [cor do veiculo]. Preserve seu design verdadeiro, materiais, medidas aparentes e características do modelo, usando imagem de referência se disponível. Exiba-o inteiro em vista de três quartos com câmera a uma altura natural, lente 50–70 mm, proporções físicas realistas, iluminação macia de estúdio, materiais PBR e acabamento premium.

Fundo de galeria privada em mármore preto com discretos veios dourados, luz âmbar indireta e piso escuro acetinado/polido, com escala adequada ao objeto e sombra de contato natural. Se for item pequeno, suporte de exposição discreto em preto, sem inscrições; se for item grande, área no chão desimpedida. Imagem quadrada 1:1, 1024×1024 ou maior, objeto ocupando a maior parte do quadro, margem de segurança. Sem pessoas, texto, outros itens, marca-d'água, interface, colagem, moldura ou recorte. Não transforme cores ou materiais apenas por causa da iluminação.
```

## 7. Checklist para colocar as imagens no painel

### Qual arquivo usar?

| Uso | Recomendação |
| --- | --- |
| Card principal clássico | 1:1, render completo com showroom, WebP ou PNG na origem. |
| Render independente | 1:1 PNG com alfa real ou WebP com alfa; fundo escolhido à parte. |
| Balão de cliente, miniatura de evento | Imagem compacta, mesmo modelo e mesma cor, preferencialmente transparente. |
| Capa panorâmica | Aproximadamente 3:1, veículo à direita; esquerda escura livre. |
| Cenário vazio | Utilize os arquivos WebP locais de 510×510 quando houver compatibilidade. |

### Fluxo recomendado do administrador

1. Entre com uma conta que realmente tenha papel de administrador.
2. Abra **Administração → Novo veículo** para cadastrar o principal, ou **Modelos e variantes → Gerenciar modelo** para editar um existente ou criar variantes da família.
3. Nomeie a versão de forma distinta, incluindo a cor quando for apenas uma variante de pintura. Preencha categoria, coleção/acesso, nível necessário, preço inicial/normal, ficha e data. Escolha Visível, Bloqueada ou Oculta; e se terá card próprio ou ficará somente na ficha principal.
4. Para editar o visual, abra **Imagens do catálogo** ou a opção **Editar imagens** na ficha. Baixe a arte original completa se precisar de referência. Carregue a imagem principal e, opcionalmente, a compacta/recorte independente.
5. Para montar em camadas, carregue o render verdadeiramente transparente, selecione o cenário da biblioteca e habilite a composição quando desejar. Use a prévia, o zoom (70–220%), posição e modo de ajuste para garantir que o carro não fique pequeno ou cortado.
6. Para uma nova cor, anexe a imagem aprovada ao gerador e use o prompt 3.1 ou 3.2; cadastre a nova arte como variante. O jogo não gera outra cor sozinho, nem aplica tonalização.
7. Para eventos e comunicados, selecione o veículo no catálogo, cenário/capa disponível, texto, calendário e recompensas desejadas. Deixe o jogo renderizar a tipografia por cima das capas.
8. Revise o resultado em desktop e celular e confirme se a cor, formato, visibilidade, data e dados técnicos são coerentes antes de salvar/anunciar.

### Evite arquivos pesados

- Guarde as imagens de alta resolução originais em seu próprio acervo para futuras edições. O painel otimiza uploads para WebP (limites aproximados de 45 KB para a arte principal e 21 KB para a compacta, sujeitos à compressão e ao formato). Para muitos modelos, prefira URLs HTTPS estáveis de imagens de uso autorizado, servindo arquivos WebP otimizados.
- As pranchas WebP locais já fazem parte do pacote; elas não precisam buscar cada carro na Wikipédia nem executar um motor 3D. Um link externo também é transferido pelo navegador, portanto não significa transferência zero.
- O Firestore tem limite de documento; o controle de tamanho do catálogo compartilhado fica na aplicação. Não publique uma grande quantidade de arquivos enormes codificados como texto dentro do documento.
- Se uma URL não permitir processamento por CORS, carregue o arquivo original e confira a prévia. Se o gerador não oferecer alfa verdadeiro, use um editor de imagens externo para fazer as camadas. O painel não tem mais recorte automático.
- Um render 2D não permite girar a geometria como um modelo 3D. O giro do card do jogo exibe a ficha, e não outras perspectivas do veículo.

## 8. Referências dos arquivos e manutenção

- [Cenários disponíveis e associações de categoria](src/studio.js)
- [Editor visual e validação do formato](src/visual-assets.js)
- [Mapeamento das pranchas de carros](src/render-atlas.js)
- [Modelo de variantes e estados](src/variants.js)
- [Catálogo e cadastro de lançamento](src/launches.js)
- [Histórico completo da criação do jogo](CHANGELOG.md#registro-historico-completo)

Todos os prompts podem ser reutilizados substituindo os mesmos dois campos. Se preferir consistência absoluta de fundo, use diretamente os arquivos da biblioteca local; se preferir consistência de um veículo já gerado, use sua própria arte como imagem de referência na edição de cor, mantendo composição e geometria. Sempre confira a fidelidade do resultado antes de publicar.

