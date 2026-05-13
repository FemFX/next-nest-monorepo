#!/bin/bash

# Шаг 1: Заменить "() =>" на "() =>" во всех файлах в текущей директории и поддиректориях
find . -type f -exec sed -i '' 's/() =>/() =>/g' {} +

# Шаг 2: Заменить "data?:" на "data:" в файлах
files=(
  "src/gen/hooks/architecturalProjects/useReorderArchitecturalProjects.ts"
  "src/gen/hooks/contacts/useCreateContact.ts"
  "src/gen/hooks/paymentStages/useCreatePaymentStages.ts"
  "src/gen/hooks/projects/useReorderProjects.ts"
  "src/gen/hooks/projectsStages/useReorderProjectStages.ts"
  "src/gen/hooks/projectsWorks/useReorderProjectWorks.ts"
  "src/gen/hooks/storage/useReorderStorageItems.ts"
  "src/gen/hooks/planPayments/useCreatePlanPayments.ts"
  "src/gen/hooks/files/useCreateFiles.ts"
)

for file in "${files[@]}"; do
  if [[ -f "$file" ]]; then
    perl -pi -e 's/data\?:/data:/g' "$file"
    echo "Обработан файл: $file"
  else
    echo "Файл не найден: $file"
  fi
done

# Шаг 3: biome

biome check . --write

# Шаг 4: Удалить .DS_Store файлы
find . -name '.DS_Store' -type f -delete
echo "Удалены все .DS_Store файлы."
