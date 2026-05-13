ADD CONSTRAINT "project_works_started_at_check" CHECK (started_at <= completed_at),
ADD CONSTRAINT "project_works_fact_started_at_check" CHECK (fact_started_at <= fact_completed_at);

ALTER TABLE "contacts"
ADD CONSTRAINT "contacts_birthday_check" CHECK (birthday IS NULL OR birthday <= CURRENT_DATE),
ADD CONSTRAINT "contacts_name_or_clarification_check"
CHECK (
    (LENGTH(name) > 0 OR LENGTH(surname) > 0 OR LENGTH(patronymic) > 0 OR LENGTH(clarification) > 0)
),

ALTER TABLE "transactions"
ADD CONSTRAINT "transactions_unique_accounts_check" CHECK (from_account_id <> to_account_id);

ALTER TABLE "resource_orders"
ADD CONSTRAINT "resource_orders_production_dates_check" CHECK ((start_production_date IS NULL AND end_production_date IS NULL) OR (start_production_date < end_production_date));

ALTER TABLE "resource_acceptance_items"
ADD CONSTRAINT "resource_acceptance_items_fact_volume_lte_than_volume_check" CHECK (fact_volume <= volume),

ALTER TABLE "contact_social_networks"
ADD CONSTRAINT "contact_social_networks_username_check" CHECK (LENGTH(username) > 0);

ALTER TABLE "task_labels"
ADD CONSTRAINT "task_labels_color_check" CHECK (
  color ~* '^#[0-9A-Fa-f]{6}$'
);

ALTER TABLE "storage_objects"
ADD CONSTRAINT "storage_objects_size_check" CHECK (size > 0),
ADD CONSTRAINT "storage_objects_extension_check" CHECK (LENGTH(extension) > 0),
ADD CONSTRAINT "storage_objects_original_filename_check" CHECK (LENGTH(original_filename) > 0),
ADD CONSTRAINT "storage_objects_mime_type_check" CHECK (mime_type ~* '^[a-z]+/[a-z0-9.+-]+$'),
ADD CONSTRAINT "storage_objects_hash_check" CHECK (hash ~ '^[0-9a-f]{64}$');

ALTER TABLE "payment_stages"
ADD CONSTRAINT "payment_stages_conditions_check" CHECK (LENGTH(conditions) > 0),

ALTER TABLE "bank_accounts"
ADD CONSTRAINT "bank_accounts_number_check" CHECK (number ~ '^\d{20}$'),
ADD CONSTRAINT "bank_accounts_bic_check" CHECK (bic ~ '^\d{9}$');

ALTER TABLE "resources"
ADD CONSTRAINT "resources_unit_price_check" CHECK (unit_price >= 0),
ADD CONSTRAINT "resources_unit_price_is_integer_check" CHECK (
  NOT is_integer OR unit_price = floor(unit_price)
);

ALTER TABLE "counterparties"
ADD CONSTRAINT "counterparties_inn_check" CHECK (inn IS NULL OR inn ~ '^\d{10}$|^\d{12}$'),
ADD CONSTRAINT "counterparties_ogrn_check" CHECK (ogrn IS NULL OR ogrn ~ '^\d{13}$|^\d{15}$'),
ADD CONSTRAINT "counterparties_kpp_check" CHECK (kpp IS NULL OR kpp ~ '^\d{9}$'),
ADD CONSTRAINT "counterparties_snils_check" CHECK (snils IS NULL OR snils ~ '^\d{11}$'),
ADD CONSTRAINT "counterparties_email_check" CHECK (email IS NULL OR is_valid_email(email)),
-- ADD CONSTRAINT "counterparties_phone_russian_format_check" CHECK (phone IS NULL OR is_valid_phone(phone)),
ADD CONSTRAINT "counterparties_passport_series_check" CHECK (
  passport_series IS NULL OR passport_series ~ '^\d{4}$'
),
ADD CONSTRAINT "counterparties_passport_number_check" CHECK (
  passport_number IS NULL OR passport_number ~ '^\d{6}$'
),
ADD CONSTRAINT "counterparties_passport_department_code_check" CHECK (
  passport_department_code IS NULL OR passport_department_code ~ '^\d{6}$'
),
ADD CONSTRAINT "counterparties_passport_issue_date_check" CHECK (
  passport_issue_date IS NULL OR passport_issue_date <= CURRENT_DATE
);

ALTER TABLE "commerce_proposals"
ADD CONSTRAINT "commerce_proposals_price_consistency" CHECK (old_price IS NULL OR old_price >= base_price),
ADD CONSTRAINT "commerce_proposals_base_price_check" CHECK (base_price >= 0),
ADD CONSTRAINT "commerce_proposals_area_check" CHECK (area >= 0),
ADD CONSTRAINT "commerce_proposals_house_area_check" CHECK (house_area >= 0);

ALTER TABLE "companies"
ADD CONSTRAINT "companies_inn_check" CHECK (inn ~ '^\d{10}|\d{12}$'),
ADD CONSTRAINT "companies_ogrn_check" CHECK (ogrn ~ '^\d{13}|\d{15}$'),
ADD CONSTRAINT "companies_kpp_check" CHECK (kpp ~ '^\d{9}$'),
-- ADD CONSTRAINT "companies_phone_russian_format_check" CHECK (phone IS NULL OR is_valid_phone(phone));

ALTER TABLE sessions
ADD CONSTRAINT check_ip_format CHECK (
  ip IS NULL
  OR ip ~ '^((25[0-5]|2[0-4][0-9]|[0-1]?[0-9][0-9]?)\.){3}(25[0-5]|2[0-4][0-9]|[0-1]?[0-9][0-9]?)$' -- IPv4
  OR ip ~ '^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$' -- IPv6
);
