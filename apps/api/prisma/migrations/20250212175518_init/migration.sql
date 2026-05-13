-- CreateEnum
CREATE TYPE "project_work_status" AS ENUM ('open', 'in_progress', 'done', 'completed');

-- CreateEnum
CREATE TYPE "work_act_status" AS ENUM ('open', 'in_progress', 'done');

-- CreateEnum
CREATE TYPE "supply_order_status" AS ENUM ('in_progress', 'in_production', 'in_delivery', 'done');

-- CreateEnum
CREATE TYPE "configuration_key" AS ENUM ('portal_title');

-- CreateEnum
CREATE TYPE "auth_role" AS ENUM ('owner', 'admin', 'manager', 'foreman', 'engineer', 'estimator', 'architect', 'supplier', 'accountant', 'director');

-- CreateEnum
CREATE TYPE "platform_type" AS ENUM ('ios', 'android', 'browser');

-- CreateEnum
CREATE TYPE "oauth_provider" AS ENUM ('yandex');

-- CreateEnum
CREATE TYPE "system_folder_type" AS ENUM ('architectural_projects', 'projects', 'document_templates');

-- CreateEnum
CREATE TYPE "attachmentable_entity" AS ENUM ('task', 'comment', 'contact', 'transaction', 'plan_payment', 'project_report', 'supply_order', 'work_act', 'project_issue');

-- CreateEnum
CREATE TYPE "commentable_entity" AS ENUM ('task', 'contact', 'plan_payment', 'project', 'architectural_project', 'work_act', 'supply_order');

-- CreateEnum
CREATE TYPE "architectural_project_status" AS ENUM ('draft', 'in_progress', 'cancelled', 'on_hold', 'done', 'completed');

-- CreateEnum
CREATE TYPE "project_status" AS ENUM ('draft', 'in_progress', 'cancelled', 'on_hold', 'done', 'completed');

-- CreateEnum
CREATE TYPE "plan_payment_type" AS ENUM ('income', 'outcome');

-- CreateEnum
CREATE TYPE "financial_account_type" AS ENUM ('individual', 'settlement', 'cash');

-- CreateEnum
CREATE TYPE "taskable_entity" AS ENUM ('project', 'architectural_project', 'contact');

-- CreateEnum
CREATE TYPE "task_status" AS ENUM ('open', 'in_progress', 'done', 'completed');

-- CreateEnum
CREATE TYPE "task_member_role" AS ENUM ('creator', 'observer', 'assignee', 'co_assignee');

-- CreateEnum
CREATE TYPE "gender" AS ENUM ('male', 'female', 'ambiguous');

-- CreateEnum
CREATE TYPE "marital_status" AS ENUM ('not_married', 'married', 'undisclosed');

-- CreateEnum
CREATE TYPE "contact_type" AS ENUM ('client', 'subcontractor', 'supplier', 'agent', 'employee', 'other');

-- CreateEnum
CREATE TYPE "social_network" AS ENUM ('vk', 'telegram', 'whatsapp', 'youtube');

-- CreateEnum
CREATE TYPE "resource_type" AS ENUM ('material', 'overhead', 'mechanisms');

-- CreateEnum
CREATE TYPE "project_agreement_on_specification_line_action" AS ENUM ('added', 'changed');

-- CreateEnum
CREATE TYPE "counterparty_type" AS ENUM ('individual', 'individual_entrepreneur', 'legal_entity');

-- CreateEnum
CREATE TYPE "counterparty_category" AS ENUM ('client', 'supplier', 'subcontractor', 'employee', 'other');

-- CreateEnum
CREATE TYPE "transaction_type" AS ENUM ('income', 'outcome', 'transfer');

-- CreateEnum
CREATE TYPE "transaction_category" AS ENUM ('revenue', 'direct_costs', 'indirect_costs', 'before_net_profit', 'after_net_profit', 'other', 'exclude');

-- CreateEnum
CREATE TYPE "transaction_kind" AS ENUM ('operational', 'investment', 'financial');

-- CreateEnum
CREATE TYPE "auditable_entity" AS ENUM ('project', 'task', 'contact', 'architectural_project', 'project_resource', 'project_work');

-- CreateEnum
CREATE TYPE "document_template_scope" AS ENUM ('contract', 'additional_agreement');

-- CreateEnum
CREATE TYPE "priority" AS ENUM ('high', 'normal', 'low');

-- CreateEnum
CREATE TYPE "project_issue_type" AS ENUM ('directive', 'defect');

-- CreateTable
CREATE TABLE "users" (
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "avatar_id" TEXT,
    "role" "auth_role" NOT NULL,
    "display_name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "email_verified" BOOLEAN NOT NULL DEFAULT false,
    "phone" TEXT,
    "telegram_chat_id" TEXT,
    "telegram_token" TEXT,
    "telegram_token_expires_at" TIMESTAMP(3),
    "password_hash" TEXT,
    "contact_id" INTEGER,
    "is_banned" BOOLEAN NOT NULL DEFAULT false,
    "is_restricted" BOOLEAN NOT NULL DEFAULT false,
    "last_sign_in_at" TIMESTAMP(3),
    "password_changed_at" TIMESTAMP(3),

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "notifications" (
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "id" SERIAL NOT NULL,
    "key" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "user_id" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "task_id" INTEGER,
    "project_id" INTEGER,
    "is_read" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "notifications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sessions" (
    "id" TEXT NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "ip" TEXT,
    "country" TEXT,
    "city" TEXT,
    "platform" "platform_type" NOT NULL,
    "user_agent" TEXT,
    "user_agent_details" JSONB,
    "user_id" INTEGER NOT NULL,
    "last_activity_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "oauth_accounts" (
    "provider_id" "oauth_provider" NOT NULL,
    "provider_user_id" TEXT NOT NULL,
    "payload" JSONB NOT NULL DEFAULT '{}',
    "user_id" INTEGER NOT NULL,

    CONSTRAINT "oauth_accounts_pkey" PRIMARY KEY ("provider_id","provider_user_id")
);

-- CreateTable
CREATE TABLE "folders" (
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "owner_id" INTEGER,
    "order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "parent_id" INTEGER,
    "system_type" "system_folder_type",
    "allowed_file_types" TEXT[] DEFAULT ARRAY['*']::TEXT[],
    "can_create_folders" BOOLEAN NOT NULL DEFAULT true,
    "can_create_files" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "folders_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "files" (
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "owner_id" INTEGER,
    "order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "folder_id" INTEGER,
    "object_id" TEXT NOT NULL,
    "project_contract_template_id" INTEGER,
    "project_contract_scan_id" INTEGER,
    "agreement_template_id" INTEGER,
    "agreement_scan_id" INTEGER,

    CONSTRAINT "files_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "file_versions" (
    "owner_id" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "file_id" INTEGER NOT NULL,
    "object_id" TEXT NOT NULL,

    CONSTRAINT "file_versions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "storage_objects" (
    "id" TEXT NOT NULL,
    "hash" CHAR(64) NOT NULL,
    "size" BIGINT NOT NULL,
    "extension" TEXT NOT NULL,
    "original_filename" TEXT NOT NULL,
    "mime_type" TEXT NOT NULL,
    "has_thumbnail" BOOLEAN NOT NULL DEFAULT false,
    "uploaded_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "storage_objects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "storage_objects_metadata" (
    "storage_object_id" TEXT NOT NULL,
    "image" JSONB,
    "video" JSONB,
    "metadata" JSONB,

    CONSTRAINT "storage_objects_metadata_pkey" PRIMARY KEY ("storage_object_id")
);

-- CreateTable
CREATE TABLE "attachments" (
    "owner_id" INTEGER,
    "order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "object_id" TEXT NOT NULL,
    "entity" "attachmentable_entity" NOT NULL,
    "task_id" INTEGER,
    "comment_id" INTEGER,
    "contact_id" INTEGER,
    "transaction_id" INTEGER,
    "plan_payment_id" INTEGER,
    "project_report_id" INTEGER,
    "supply_order_id" INTEGER,
    "project_issue_id" INTEGER,
    "work_act_id" INTEGER,

    CONSTRAINT "attachments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "comments" (
    "owner_id" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "is_pinned" BOOLEAN NOT NULL DEFAULT false,
    "text" TEXT,
    "parent_id" INTEGER,
    "entity" "commentable_entity" NOT NULL,
    "task_id" INTEGER,
    "project_id" INTEGER,
    "architectural_project_id" INTEGER,
    "contact_id" INTEGER,
    "work_act_id" INTEGER,
    "supply_order_id" INTEGER,
    "plan_payment_id" INTEGER,

    CONSTRAINT "comments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "architectural_projects" (
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "cover_id" TEXT,
    "priority" "priority" NOT NULL DEFAULT 'normal',
    "status" "architectural_project_status" NOT NULL DEFAULT 'draft',
    "title" TEXT NOT NULL,
    "description" TEXT,
    "notes" TEXT,
    "deadline" DATE,
    "requirements" TEXT NOT NULL DEFAULT '',
    "specification" TEXT NOT NULL DEFAULT '',
    "folder_id" INTEGER NOT NULL,
    "client_id" INTEGER,
    "contract_number" TEXT,
    "contract_signed_date" DATE,
    "contract_amount" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
    "contract_duration" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "architectural_projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "architectural_project_members" (
    "architectural_project_id" INTEGER NOT NULL,
    "user_id" INTEGER NOT NULL,
    "assigned_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "architectural_project_members_pkey" PRIMARY KEY ("user_id","architectural_project_id")
);

-- CreateTable
CREATE TABLE "architectural_projects_on_construction_projects" (
    "construction_project_id" INTEGER NOT NULL,
    "architectural_project_id" INTEGER NOT NULL,

    CONSTRAINT "architectural_projects_on_construction_projects_pkey" PRIMARY KEY ("construction_project_id","architectural_project_id")
);

-- CreateTable
CREATE TABLE "project_labels" (
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "color" TEXT NOT NULL,

    CONSTRAINT "project_labels_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_labels_on_projects" (
    "project_id" INTEGER NOT NULL,
    "label_id" INTEGER NOT NULL,

    CONSTRAINT "project_labels_on_projects_pkey" PRIMARY KEY ("project_id","label_id")
);

-- CreateTable
CREATE TABLE "project_labels_on_architectural_projects" (
    "project_id" INTEGER NOT NULL,
    "label_id" INTEGER NOT NULL,

    CONSTRAINT "project_labels_on_architectural_projects_pkey" PRIMARY KEY ("project_id","label_id")
);

-- CreateTable
CREATE TABLE "projects" (
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "cover_id" TEXT,
    "priority" "priority" NOT NULL DEFAULT 'normal',
    "status" "project_status" NOT NULL DEFAULT 'draft',
    "title" TEXT NOT NULL,
    "description" TEXT,
    "notes" TEXT,
    "deadline" DATE,
    "latitude" DOUBLE PRECISION NOT NULL DEFAULT 55.7558,
    "longitude" DOUBLE PRECISION NOT NULL DEFAULT 37.6173,
    "address" TEXT NOT NULL DEFAULT '',
    "cadastral_number" TEXT NOT NULL DEFAULT '',
    "distance_from_mkad" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "contract_number" TEXT,
    "contract_signed_date" DATE,
    "contract_amount" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
    "contract_duration" INTEGER NOT NULL DEFAULT 0,
    "folder_id" INTEGER NOT NULL,
    "documents_folder_id" INTEGER NOT NULL,
    "media_files_folder_id" INTEGER NOT NULL,
    "project_architectural_documents_folder_id" INTEGER NOT NULL,
    "client_id" INTEGER,
    "company_id" INTEGER,

    CONSTRAINT "projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_media_files" (
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "file_id" INTEGER NOT NULL,
    "stage_id" INTEGER,
    "work_id" INTEGER,
    "report_id" INTEGER,

    CONSTRAINT "project_media_files_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "projects_specification_lines" (
    "order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "project_id" INTEGER NOT NULL,
    "value" TEXT NOT NULL,

    CONSTRAINT "projects_specification_lines_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_agreements_on_specification_lines" (
    "action" "project_agreement_on_specification_line_action" NOT NULL,
    "value" TEXT NOT NULL,
    "line_id" INTEGER NOT NULL,
    "agreement_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "project_agreements_on_specification_lines_pkey" PRIMARY KEY ("line_id","agreement_id")
);

-- CreateTable
CREATE TABLE "project_architectural_documentation_files" (
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "need_before_start" BOOLEAN NOT NULL DEFAULT false,
    "project_id" INTEGER NOT NULL,
    "file_id" INTEGER,

    CONSTRAINT "project_architectural_documentation_files_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_reports" (
    "owner_id" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "project_id" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "content" TEXT,
    "from" DATE NOT NULL,
    "to" DATE NOT NULL,
    "project_stage_id" INTEGER,
    "project_work_id" INTEGER,

    CONSTRAINT "project_reports_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_members" (
    "project_id" INTEGER NOT NULL,
    "user_id" INTEGER NOT NULL,
    "assigned_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "project_members_pkey" PRIMARY KEY ("user_id","project_id")
);

-- CreateTable
CREATE TABLE "project_contacts" (
    "comment" TEXT,
    "project_id" INTEGER NOT NULL,
    "contact_id" INTEGER NOT NULL,
    "assigned_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "project_contacts_pkey" PRIMARY KEY ("contact_id","project_id")
);

-- CreateTable
CREATE TABLE "project_agreements" (
    "owner_id" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "project_id" INTEGER NOT NULL,
    "number" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "document_text" TEXT NOT NULL,
    "duration_change" INTEGER NOT NULL DEFAULT 0,
    "amount_change" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
    "signed_date" DATE,

    CONSTRAINT "project_agreements_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_stages" (
    "owner_id" INTEGER,
    "order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "description" TEXT,
    "project_id" INTEGER NOT NULL,
    "stage_id" INTEGER NOT NULL,

    CONSTRAINT "project_stages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_stage_checklist_items" (
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "is_checked" BOOLEAN NOT NULL DEFAULT false,
    "stage_id" INTEGER NOT NULL,
    "checked_at" TIMESTAMP(3),

    CONSTRAINT "project_stage_checklist_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_works" (
    "owner_id" INTEGER,
    "order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "status" "project_work_status" NOT NULL DEFAULT 'open',
    "is_overhead" BOOLEAN NOT NULL DEFAULT false,
    "stage_id" INTEGER NOT NULL,
    "comment" TEXT,
    "plan_volume" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
    "actual_volume" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
    "plan_unit_price" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
    "actual_unit_price" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
    "unit_measure_id" INTEGER NOT NULL,
    "started_at" TIMESTAMP(3) NOT NULL,
    "fact_started_at" TIMESTAMP(3),
    "completed_at" TIMESTAMP(3) NOT NULL,
    "fact_completed_at" TIMESTAMP(3),
    "work_id" INTEGER NOT NULL,

    CONSTRAINT "project_works_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_work_act_items" (
    "order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "comment" TEXT,
    "amount" DECIMAL(19,4) NOT NULL,
    "work_act_id" INTEGER NOT NULL,
    "project_work_id" INTEGER NOT NULL,

    CONSTRAINT "project_work_act_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "work_acts" (
    "owner_id" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "status" "work_act_status" NOT NULL DEFAULT 'open',
    "project_id" INTEGER NOT NULL,
    "comment" TEXT,
    "subcontractor_id" INTEGER,
    "date" TIMESTAMP(3),

    CONSTRAINT "work_acts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "subcontractors_on_project_works" (
    "project_work_id" INTEGER NOT NULL,
    "subcontractor_id" INTEGER NOT NULL,

    CONSTRAINT "subcontractors_on_project_works_pkey" PRIMARY KEY ("subcontractor_id","project_work_id")
);

-- CreateTable
CREATE TABLE "project_issues" (
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "type" "project_issue_type" NOT NULL,
    "due_date" TIMESTAMP(3) NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "resolved_at" TIMESTAMP(3),
    "project_work_id" INTEGER NOT NULL,

    CONSTRAINT "project_issues_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_work_checklist_items" (
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "work_id" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "is_checked" BOOLEAN NOT NULL DEFAULT false,
    "checked_at" TIMESTAMP(3),

    CONSTRAINT "project_work_checklist_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_work_dependencies" (
    "dependent_work_id" INTEGER NOT NULL,
    "depends_on_work_id" INTEGER NOT NULL,

    CONSTRAINT "project_work_dependencies_pkey" PRIMARY KEY ("dependent_work_id","depends_on_work_id")
);

-- CreateTable
CREATE TABLE "project_resources" (
    "owner_id" INTEGER,
    "order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "is_overhead" BOOLEAN NOT NULL DEFAULT false,
    "work_id" INTEGER NOT NULL,
    "comment" TEXT,
    "plan_volume" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
    "actual_volume" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
    "plan_unit_price" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
    "actual_unit_price" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
    "unit_measure_id" INTEGER NOT NULL,
    "resource_id" INTEGER NOT NULL,
    "supplier_id" INTEGER,

    CONSTRAINT "project_resources_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "supply_order_items" (
    "order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "comment" TEXT,
    "volume" DECIMAL(19,4) NOT NULL,
    "unit_price" DECIMAL(19,4) NOT NULL,
    "supply_order_id" INTEGER NOT NULL,
    "project_resource_id" INTEGER NOT NULL,

    CONSTRAINT "supply_order_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "supply_orders" (
    "owner_id" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "project_id" INTEGER NOT NULL,
    "status" "supply_order_status" NOT NULL DEFAULT 'in_progress',
    "comment" TEXT,
    "supplier_id" INTEGER,
    "delivery_date" TIMESTAMP(3),
    "production_start_date" TIMESTAMP(3),
    "production_end_date" TIMESTAMP(3),

    CONSTRAINT "supply_orders_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "financial_articles" (
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "type" "transaction_type" NOT NULL,
    "kind" "transaction_kind" NOT NULL,
    "category" "transaction_category" NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "parent_id" INTEGER,

    CONSTRAINT "financial_articles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "transactions" (
    "owner_id" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "type" "transaction_type" NOT NULL,
    "date" DATE NOT NULL,
    "comment" TEXT,
    "amount" DECIMAL(19,4) NOT NULL,
    "from_account_id" INTEGER,
    "to_account_id" INTEGER,
    "counterparty_id" INTEGER,

    CONSTRAINT "transactions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cash_flows" (
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "transaction_id" INTEGER NOT NULL,
    "article_id" INTEGER NOT NULL,
    "amount" DECIMAL(19,4) NOT NULL,
    "comment" TEXT NOT NULL DEFAULT '',
    "plan_payment_id" INTEGER,
    "project_id" INTEGER,
    "architectural_project_id" INTEGER,
    "project_contract_id" INTEGER,
    "project_agreement_id" INTEGER,
    "architectural_project_contract_id" INTEGER,
    "order_id" INTEGER,
    "work_act_id" INTEGER,

    CONSTRAINT "cash_flows_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "plan_payments" (
    "owner_id" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "type" "plan_payment_type" NOT NULL,
    "amount" DECIMAL(19,4) NOT NULL,
    "date" DATE,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "account_id" INTEGER,
    "counterparty_id" INTEGER,
    "article_id" INTEGER,
    "project_id" INTEGER,
    "architectural_project_id" INTEGER,
    "project_contract_id" INTEGER,
    "project_agreement_id" INTEGER,
    "architectural_project_contract_id" INTEGER,
    "supply_order_id" INTEGER,
    "work_act_id" INTEGER,

    CONSTRAINT "plan_payments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "financial_accounts" (
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "type" "financial_account_type" NOT NULL,
    "title" TEXT NOT NULL,
    "correspondent_account" TEXT,
    "number" TEXT,
    "bankCode" TEXT,
    "bank_name" TEXT,
    "initial_balance" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
    "manager_id" INTEGER,

    CONSTRAINT "financial_accounts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tasks_on_entities" (
    "order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "task_id" INTEGER NOT NULL,
    "entity" "taskable_entity" NOT NULL,
    "contact_id" INTEGER,
    "project_id" INTEGER,
    "architectural_project_id" INTEGER,

    CONSTRAINT "tasks_on_entities_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tasks" (
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "owner_id" INTEGER,
    "order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "status" "task_status" NOT NULL DEFAULT 'open',
    "priority" "priority" NOT NULL DEFAULT 'normal',
    "cover_id" TEXT,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "due_date" TIMESTAMP(3),
    "parent_id" INTEGER,
    "reject_reason" TEXT,

    CONSTRAINT "tasks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "task_labels" (
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "color" TEXT NOT NULL,

    CONSTRAINT "task_labels_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "task_labels_on_tasks" (
    "task_id" INTEGER NOT NULL,
    "label_id" INTEGER NOT NULL,

    CONSTRAINT "task_labels_on_tasks_pkey" PRIMARY KEY ("task_id","label_id")
);

-- CreateTable
CREATE TABLE "task_life_cycle_status_events" (
    "id" SERIAL NOT NULL,
    "status" "task_status" NOT NULL,
    "reject_reason" TEXT,
    "task_id" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "task_life_cycle_status_events_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "task_members" (
    "role" "task_member_role" NOT NULL,
    "task_id" INTEGER NOT NULL,
    "user_id" INTEGER NOT NULL,
    "assigned_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "task_members_pkey" PRIMARY KEY ("task_id","user_id")
);

-- CreateTable
CREATE TABLE "task_checklists" (
    "owner_id" INTEGER,
    "order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "task_id" INTEGER NOT NULL,

    CONSTRAINT "task_checklists_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "task_checklist_items" (
    "order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "is_checked" BOOLEAN NOT NULL DEFAULT false,
    "checklist_id" INTEGER NOT NULL,

    CONSTRAINT "task_checklist_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "contacts" (
    "owner_id" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "types" "contact_type"[] DEFAULT ARRAY[]::"contact_type"[],
    "name" TEXT NOT NULL DEFAULT '',
    "surname" TEXT NOT NULL DEFAULT '',
    "patronymic" TEXT NOT NULL DEFAULT '',
    "clarification" TEXT NOT NULL DEFAULT '',
    "gender" "gender" NOT NULL DEFAULT 'ambiguous',
    "marital_status" "marital_status" NOT NULL DEFAULT 'undisclosed',
    "birthday" DATE,
    "email" TEXT,
    "phone" TEXT,
    "notes" TEXT,

    CONSTRAINT "contacts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "contact_social_networks" (
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "platform" "social_network" NOT NULL,
    "username" TEXT NOT NULL,
    "contact_id" INTEGER NOT NULL,

    CONSTRAINT "contact_social_networks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "stages" (
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,

    CONSTRAINT "stages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "stage_checklist_items" (
    "order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "stage_id" INTEGER NOT NULL,

    CONSTRAINT "stage_checklist_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "works_on_stages" (
    "volume" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
    "stage_id" INTEGER NOT NULL,
    "work_id" INTEGER NOT NULL,

    CONSTRAINT "works_on_stages_pkey" PRIMARY KEY ("stage_id","work_id")
);

-- CreateTable
CREATE TABLE "works" (
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "duration" INTEGER NOT NULL DEFAULT 1,
    "unit_measure_id" INTEGER NOT NULL,
    "unit_price" DECIMAL(19,4) NOT NULL DEFAULT 0.0,

    CONSTRAINT "works_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "work_checklist_items" (
    "order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "work_id" INTEGER NOT NULL,

    CONSTRAINT "work_checklist_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "subcontractors_on_works" (
    "unit_price" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
    "work_id" INTEGER NOT NULL,
    "subcontractor_id" INTEGER NOT NULL,

    CONSTRAINT "subcontractors_on_works_pkey" PRIMARY KEY ("work_id","subcontractor_id")
);

-- CreateTable
CREATE TABLE "resources_on_works" (
    "volume" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
    "volume_frozen" BOOLEAN NOT NULL DEFAULT false,
    "work_id" INTEGER NOT NULL,
    "resource_id" INTEGER NOT NULL,

    CONSTRAINT "resources_on_works_pkey" PRIMARY KEY ("work_id","resource_id")
);

-- CreateTable
CREATE TABLE "resources" (
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "type" "resource_type" NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "unit_price" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
    "unit_measure_id" INTEGER NOT NULL,
    "url" TEXT,
    "is_integer" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "resources_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "suppliers_on_resources" (
    "unit_price" DECIMAL(19,4) NOT NULL DEFAULT 0.0,
    "url" TEXT,
    "resource_id" INTEGER NOT NULL,
    "supplier_id" INTEGER NOT NULL,

    CONSTRAINT "suppliers_on_resources_pkey" PRIMARY KEY ("resource_id","supplier_id")
);

-- CreateTable
CREATE TABLE "unit_measures" (
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "alias" TEXT NOT NULL,

    CONSTRAINT "unit_measures_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "counterparties" (
    "is_archived" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "type" "counterparty_type" NOT NULL,
    "categories" "counterparty_category"[] DEFAULT ARRAY['other']::"counterparty_category"[],
    "title" TEXT NOT NULL,
    "inn" TEXT,
    "full_name" TEXT,
    "short_name" TEXT,
    "kpp" TEXT,
    "ogrn" TEXT,
    "okpo" TEXT,
    "name" TEXT,
    "surname" TEXT,
    "patronymic" TEXT,
    "passport_series" TEXT,
    "passport_number" TEXT,
    "passport_issue_date" DATE,
    "passport_issued_by" TEXT,
    "passport_department_code" TEXT,
    "email" TEXT,
    "phone" TEXT,
    "website" TEXT,
    "legal_address" TEXT,
    "postal_address" TEXT,
    "actual_address" TEXT,
    "notes" TEXT,

    CONSTRAINT "counterparties_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "contacts_on_counterparties" (
    "counterparty_id" INTEGER NOT NULL,
    "contact_id" INTEGER NOT NULL,
    "comment" TEXT,

    CONSTRAINT "contacts_on_counterparties_pkey" PRIMARY KEY ("counterparty_id","contact_id")
);

-- CreateTable
CREATE TABLE "audit_trails" (
    "id" SERIAL NOT NULL,
    "action" TEXT NOT NULL,
    "changes" JSONB[],
    "entity" "auditable_entity" NOT NULL,
    "project_id" INTEGER,
    "task_id" INTEGER,
    "contact_id" INTEGER,
    "architectural_project_id" INTEGER,
    "performer_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "audit_trails_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "company_legal_entities" (
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "full_name" TEXT,
    "short_name" TEXT,
    "inn" TEXT NOT NULL,
    "kpp" TEXT,
    "email" TEXT,
    "phone" TEXT,
    "website" TEXT,
    "legal_address" TEXT,
    "postal_address" TEXT,
    "actual_address" TEXT,
    "director_name" TEXT,
    "director_surname" TEXT,
    "director_patronymic" TEXT,

    CONSTRAINT "company_legal_entities_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "configuration_document_templates" (
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "scope" "document_template_scope" NOT NULL,
    "file_id" INTEGER NOT NULL,

    CONSTRAINT "configuration_document_templates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "settings" (
    "key" "configuration_key" NOT NULL,
    "value" TEXT NOT NULL,

    CONSTRAINT "settings_pkey" PRIMARY KEY ("key")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "users_phone_key" ON "users"("phone");

-- CreateIndex
CREATE UNIQUE INDEX "users_telegram_chat_id_key" ON "users"("telegram_chat_id");

-- CreateIndex
CREATE UNIQUE INDEX "users_telegram_token_key" ON "users"("telegram_token");

-- CreateIndex
CREATE UNIQUE INDEX "users_contact_id_key" ON "users"("contact_id");

-- CreateIndex
CREATE UNIQUE INDEX "folders_system_type_key" ON "folders"("system_type");

-- CreateIndex
CREATE UNIQUE INDEX "files_project_contract_template_id_key" ON "files"("project_contract_template_id");

-- CreateIndex
CREATE UNIQUE INDEX "files_project_contract_scan_id_key" ON "files"("project_contract_scan_id");

-- CreateIndex
CREATE UNIQUE INDEX "files_agreement_template_id_key" ON "files"("agreement_template_id");

-- CreateIndex
CREATE UNIQUE INDEX "files_agreement_scan_id_key" ON "files"("agreement_scan_id");

-- CreateIndex
CREATE UNIQUE INDEX "storage_objects_hash_key" ON "storage_objects"("hash");

-- CreateIndex
CREATE UNIQUE INDEX "architectural_projects_title_key" ON "architectural_projects"("title");

-- CreateIndex
CREATE UNIQUE INDEX "architectural_projects_folder_id_key" ON "architectural_projects"("folder_id");

-- CreateIndex
CREATE UNIQUE INDEX "architectural_projects_contract_number_key" ON "architectural_projects"("contract_number");

-- CreateIndex
CREATE UNIQUE INDEX "project_labels_title_key" ON "project_labels"("title");

-- CreateIndex
CREATE UNIQUE INDEX "projects_title_key" ON "projects"("title");

-- CreateIndex
CREATE UNIQUE INDEX "projects_contract_number_key" ON "projects"("contract_number");

-- CreateIndex
CREATE UNIQUE INDEX "projects_folder_id_key" ON "projects"("folder_id");

-- CreateIndex
CREATE UNIQUE INDEX "projects_documents_folder_id_key" ON "projects"("documents_folder_id");

-- CreateIndex
CREATE UNIQUE INDEX "projects_media_files_folder_id_key" ON "projects"("media_files_folder_id");

-- CreateIndex
CREATE UNIQUE INDEX "projects_project_architectural_documents_folder_id_key" ON "projects"("project_architectural_documents_folder_id");

-- CreateIndex
CREATE UNIQUE INDEX "project_media_files_file_id_key" ON "project_media_files"("file_id");

-- CreateIndex
CREATE UNIQUE INDEX "project_architectural_documentation_files_file_id_key" ON "project_architectural_documentation_files"("file_id");

-- CreateIndex
CREATE UNIQUE INDEX "project_architectural_documentation_files_title_project_id_key" ON "project_architectural_documentation_files"("title", "project_id");

-- CreateIndex
CREATE UNIQUE INDEX "project_agreements_project_id_number_key" ON "project_agreements"("project_id", "number");

-- CreateIndex
CREATE UNIQUE INDEX "financial_articles_title_key" ON "financial_articles"("title");

-- CreateIndex
CREATE UNIQUE INDEX "financial_accounts_title_key" ON "financial_accounts"("title");

-- CreateIndex
CREATE UNIQUE INDEX "tasks_on_entities_task_id_project_id_key" ON "tasks_on_entities"("task_id", "project_id");

-- CreateIndex
CREATE UNIQUE INDEX "tasks_on_entities_task_id_contact_id_key" ON "tasks_on_entities"("task_id", "contact_id");

-- CreateIndex
CREATE UNIQUE INDEX "tasks_on_entities_task_id_architectural_project_id_key" ON "tasks_on_entities"("task_id", "architectural_project_id");

-- CreateIndex
CREATE UNIQUE INDEX "task_labels_title_key" ON "task_labels"("title");

-- CreateIndex
CREATE UNIQUE INDEX "contacts_email_key" ON "contacts"("email");

-- CreateIndex
CREATE UNIQUE INDEX "contacts_phone_key" ON "contacts"("phone");

-- CreateIndex
CREATE UNIQUE INDEX "contact_social_networks_contact_id_platform_username_key" ON "contact_social_networks"("contact_id", "platform", "username");

-- CreateIndex
CREATE UNIQUE INDEX "stages_title_key" ON "stages"("title");

-- CreateIndex
CREATE UNIQUE INDEX "works_title_key" ON "works"("title");

-- CreateIndex
CREATE UNIQUE INDEX "resources_title_key" ON "resources"("title");

-- CreateIndex
CREATE UNIQUE INDEX "unit_measures_title_key" ON "unit_measures"("title");

-- CreateIndex
CREATE UNIQUE INDEX "unit_measures_alias_key" ON "unit_measures"("alias");

-- CreateIndex
CREATE UNIQUE INDEX "counterparties_title_key" ON "counterparties"("title");

-- CreateIndex
CREATE UNIQUE INDEX "counterparties_ogrn_key" ON "counterparties"("ogrn");

-- CreateIndex
CREATE UNIQUE INDEX "company_legal_entities_title_key" ON "company_legal_entities"("title");

-- CreateIndex
CREATE UNIQUE INDEX "company_legal_entities_inn_key" ON "company_legal_entities"("inn");

-- CreateIndex
CREATE UNIQUE INDEX "configuration_document_templates_file_id_key" ON "configuration_document_templates"("file_id");

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_avatar_id_fkey" FOREIGN KEY ("avatar_id") REFERENCES "storage_objects"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "contacts"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_task_id_fkey" FOREIGN KEY ("task_id") REFERENCES "tasks"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "oauth_accounts" ADD CONSTRAINT "oauth_accounts_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "folders" ADD CONSTRAINT "folders_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "folders" ADD CONSTRAINT "folders_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "folders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "files" ADD CONSTRAINT "files_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "files" ADD CONSTRAINT "files_folder_id_fkey" FOREIGN KEY ("folder_id") REFERENCES "folders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "files" ADD CONSTRAINT "files_object_id_fkey" FOREIGN KEY ("object_id") REFERENCES "storage_objects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "files" ADD CONSTRAINT "files_project_contract_template_id_fkey" FOREIGN KEY ("project_contract_template_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "files" ADD CONSTRAINT "files_project_contract_scan_id_fkey" FOREIGN KEY ("project_contract_scan_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "files" ADD CONSTRAINT "files_agreement_template_id_fkey" FOREIGN KEY ("agreement_template_id") REFERENCES "project_agreements"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "files" ADD CONSTRAINT "files_agreement_scan_id_fkey" FOREIGN KEY ("agreement_scan_id") REFERENCES "project_agreements"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "file_versions" ADD CONSTRAINT "file_versions_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "file_versions" ADD CONSTRAINT "file_versions_file_id_fkey" FOREIGN KEY ("file_id") REFERENCES "files"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "file_versions" ADD CONSTRAINT "file_versions_object_id_fkey" FOREIGN KEY ("object_id") REFERENCES "storage_objects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "storage_objects_metadata" ADD CONSTRAINT "storage_objects_metadata_storage_object_id_fkey" FOREIGN KEY ("storage_object_id") REFERENCES "storage_objects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "attachments" ADD CONSTRAINT "attachments_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "attachments" ADD CONSTRAINT "attachments_object_id_fkey" FOREIGN KEY ("object_id") REFERENCES "storage_objects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "attachments" ADD CONSTRAINT "attachments_task_id_fkey" FOREIGN KEY ("task_id") REFERENCES "tasks"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "attachments" ADD CONSTRAINT "attachments_comment_id_fkey" FOREIGN KEY ("comment_id") REFERENCES "comments"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "attachments" ADD CONSTRAINT "attachments_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "contacts"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "attachments" ADD CONSTRAINT "attachments_transaction_id_fkey" FOREIGN KEY ("transaction_id") REFERENCES "transactions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "attachments" ADD CONSTRAINT "attachments_plan_payment_id_fkey" FOREIGN KEY ("plan_payment_id") REFERENCES "plan_payments"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "attachments" ADD CONSTRAINT "attachments_project_report_id_fkey" FOREIGN KEY ("project_report_id") REFERENCES "project_reports"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "attachments" ADD CONSTRAINT "attachments_supply_order_id_fkey" FOREIGN KEY ("supply_order_id") REFERENCES "supply_orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "attachments" ADD CONSTRAINT "attachments_project_issue_id_fkey" FOREIGN KEY ("project_issue_id") REFERENCES "project_issues"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "attachments" ADD CONSTRAINT "attachments_work_act_id_fkey" FOREIGN KEY ("work_act_id") REFERENCES "work_acts"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "comments"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_task_id_fkey" FOREIGN KEY ("task_id") REFERENCES "tasks"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_architectural_project_id_fkey" FOREIGN KEY ("architectural_project_id") REFERENCES "architectural_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "contacts"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_work_act_id_fkey" FOREIGN KEY ("work_act_id") REFERENCES "work_acts"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_supply_order_id_fkey" FOREIGN KEY ("supply_order_id") REFERENCES "supply_orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_plan_payment_id_fkey" FOREIGN KEY ("plan_payment_id") REFERENCES "plan_payments"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "architectural_projects" ADD CONSTRAINT "architectural_projects_cover_id_fkey" FOREIGN KEY ("cover_id") REFERENCES "storage_objects"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "architectural_projects" ADD CONSTRAINT "architectural_projects_folder_id_fkey" FOREIGN KEY ("folder_id") REFERENCES "folders"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "architectural_projects" ADD CONSTRAINT "architectural_projects_client_id_fkey" FOREIGN KEY ("client_id") REFERENCES "counterparties"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "architectural_project_members" ADD CONSTRAINT "architectural_project_members_architectural_project_id_fkey" FOREIGN KEY ("architectural_project_id") REFERENCES "architectural_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "architectural_project_members" ADD CONSTRAINT "architectural_project_members_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "architectural_projects_on_construction_projects" ADD CONSTRAINT "architectural_projects_on_construction_projects_constructi_fkey" FOREIGN KEY ("construction_project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "architectural_projects_on_construction_projects" ADD CONSTRAINT "architectural_projects_on_construction_projects_architectu_fkey" FOREIGN KEY ("architectural_project_id") REFERENCES "architectural_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_labels_on_projects" ADD CONSTRAINT "project_labels_on_projects_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_labels_on_projects" ADD CONSTRAINT "project_labels_on_projects_label_id_fkey" FOREIGN KEY ("label_id") REFERENCES "project_labels"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_labels_on_architectural_projects" ADD CONSTRAINT "project_labels_on_architectural_projects_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "architectural_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_labels_on_architectural_projects" ADD CONSTRAINT "project_labels_on_architectural_projects_label_id_fkey" FOREIGN KEY ("label_id") REFERENCES "project_labels"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_cover_id_fkey" FOREIGN KEY ("cover_id") REFERENCES "storage_objects"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_folder_id_fkey" FOREIGN KEY ("folder_id") REFERENCES "folders"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_documents_folder_id_fkey" FOREIGN KEY ("documents_folder_id") REFERENCES "folders"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_media_files_folder_id_fkey" FOREIGN KEY ("media_files_folder_id") REFERENCES "folders"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_project_architectural_documents_folder_id_fkey" FOREIGN KEY ("project_architectural_documents_folder_id") REFERENCES "folders"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_client_id_fkey" FOREIGN KEY ("client_id") REFERENCES "counterparties"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "company_legal_entities"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_media_files" ADD CONSTRAINT "project_media_files_file_id_fkey" FOREIGN KEY ("file_id") REFERENCES "files"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_media_files" ADD CONSTRAINT "project_media_files_stage_id_fkey" FOREIGN KEY ("stage_id") REFERENCES "project_stages"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_media_files" ADD CONSTRAINT "project_media_files_work_id_fkey" FOREIGN KEY ("work_id") REFERENCES "project_works"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_media_files" ADD CONSTRAINT "project_media_files_report_id_fkey" FOREIGN KEY ("report_id") REFERENCES "project_reports"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "projects_specification_lines" ADD CONSTRAINT "projects_specification_lines_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_agreements_on_specification_lines" ADD CONSTRAINT "project_agreements_on_specification_lines_line_id_fkey" FOREIGN KEY ("line_id") REFERENCES "projects_specification_lines"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_agreements_on_specification_lines" ADD CONSTRAINT "project_agreements_on_specification_lines_agreement_id_fkey" FOREIGN KEY ("agreement_id") REFERENCES "project_agreements"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_architectural_documentation_files" ADD CONSTRAINT "project_architectural_documentation_files_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_architectural_documentation_files" ADD CONSTRAINT "project_architectural_documentation_files_file_id_fkey" FOREIGN KEY ("file_id") REFERENCES "files"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_reports" ADD CONSTRAINT "project_reports_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_reports" ADD CONSTRAINT "project_reports_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_reports" ADD CONSTRAINT "project_reports_project_stage_id_fkey" FOREIGN KEY ("project_stage_id") REFERENCES "project_stages"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_reports" ADD CONSTRAINT "project_reports_project_work_id_fkey" FOREIGN KEY ("project_work_id") REFERENCES "project_works"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_members" ADD CONSTRAINT "project_members_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_members" ADD CONSTRAINT "project_members_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_contacts" ADD CONSTRAINT "project_contacts_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_contacts" ADD CONSTRAINT "project_contacts_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "contacts"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_agreements" ADD CONSTRAINT "project_agreements_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_agreements" ADD CONSTRAINT "project_agreements_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_stages" ADD CONSTRAINT "project_stages_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_stages" ADD CONSTRAINT "project_stages_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_stages" ADD CONSTRAINT "project_stages_stage_id_fkey" FOREIGN KEY ("stage_id") REFERENCES "stages"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_stage_checklist_items" ADD CONSTRAINT "project_stage_checklist_items_stage_id_fkey" FOREIGN KEY ("stage_id") REFERENCES "project_stages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_works" ADD CONSTRAINT "project_works_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_works" ADD CONSTRAINT "project_works_stage_id_fkey" FOREIGN KEY ("stage_id") REFERENCES "project_stages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_works" ADD CONSTRAINT "project_works_unit_measure_id_fkey" FOREIGN KEY ("unit_measure_id") REFERENCES "unit_measures"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_works" ADD CONSTRAINT "project_works_work_id_fkey" FOREIGN KEY ("work_id") REFERENCES "works"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_work_act_items" ADD CONSTRAINT "project_work_act_items_work_act_id_fkey" FOREIGN KEY ("work_act_id") REFERENCES "work_acts"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_work_act_items" ADD CONSTRAINT "project_work_act_items_project_work_id_fkey" FOREIGN KEY ("project_work_id") REFERENCES "project_works"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "work_acts" ADD CONSTRAINT "work_acts_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "work_acts" ADD CONSTRAINT "work_acts_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "work_acts" ADD CONSTRAINT "work_acts_subcontractor_id_fkey" FOREIGN KEY ("subcontractor_id") REFERENCES "counterparties"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "subcontractors_on_project_works" ADD CONSTRAINT "subcontractors_on_project_works_project_work_id_fkey" FOREIGN KEY ("project_work_id") REFERENCES "project_works"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "subcontractors_on_project_works" ADD CONSTRAINT "subcontractors_on_project_works_subcontractor_id_fkey" FOREIGN KEY ("subcontractor_id") REFERENCES "counterparties"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_issues" ADD CONSTRAINT "project_issues_project_work_id_fkey" FOREIGN KEY ("project_work_id") REFERENCES "project_works"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_work_checklist_items" ADD CONSTRAINT "project_work_checklist_items_work_id_fkey" FOREIGN KEY ("work_id") REFERENCES "project_works"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_work_dependencies" ADD CONSTRAINT "project_work_dependencies_dependent_work_id_fkey" FOREIGN KEY ("dependent_work_id") REFERENCES "project_works"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_work_dependencies" ADD CONSTRAINT "project_work_dependencies_depends_on_work_id_fkey" FOREIGN KEY ("depends_on_work_id") REFERENCES "project_works"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_resources" ADD CONSTRAINT "project_resources_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_resources" ADD CONSTRAINT "project_resources_work_id_fkey" FOREIGN KEY ("work_id") REFERENCES "project_works"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_resources" ADD CONSTRAINT "project_resources_unit_measure_id_fkey" FOREIGN KEY ("unit_measure_id") REFERENCES "unit_measures"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_resources" ADD CONSTRAINT "project_resources_resource_id_fkey" FOREIGN KEY ("resource_id") REFERENCES "resources"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_resources" ADD CONSTRAINT "project_resources_supplier_id_fkey" FOREIGN KEY ("supplier_id") REFERENCES "counterparties"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "supply_order_items" ADD CONSTRAINT "supply_order_items_supply_order_id_fkey" FOREIGN KEY ("supply_order_id") REFERENCES "supply_orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "supply_order_items" ADD CONSTRAINT "supply_order_items_project_resource_id_fkey" FOREIGN KEY ("project_resource_id") REFERENCES "project_resources"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "supply_orders" ADD CONSTRAINT "supply_orders_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "supply_orders" ADD CONSTRAINT "supply_orders_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "supply_orders" ADD CONSTRAINT "supply_orders_supplier_id_fkey" FOREIGN KEY ("supplier_id") REFERENCES "counterparties"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "financial_articles" ADD CONSTRAINT "financial_articles_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "financial_articles"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transactions" ADD CONSTRAINT "transactions_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transactions" ADD CONSTRAINT "transactions_from_account_id_fkey" FOREIGN KEY ("from_account_id") REFERENCES "financial_accounts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transactions" ADD CONSTRAINT "transactions_to_account_id_fkey" FOREIGN KEY ("to_account_id") REFERENCES "financial_accounts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transactions" ADD CONSTRAINT "transactions_counterparty_id_fkey" FOREIGN KEY ("counterparty_id") REFERENCES "counterparties"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cash_flows" ADD CONSTRAINT "cash_flows_transaction_id_fkey" FOREIGN KEY ("transaction_id") REFERENCES "transactions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cash_flows" ADD CONSTRAINT "cash_flows_article_id_fkey" FOREIGN KEY ("article_id") REFERENCES "financial_articles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cash_flows" ADD CONSTRAINT "cash_flows_plan_payment_id_fkey" FOREIGN KEY ("plan_payment_id") REFERENCES "plan_payments"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cash_flows" ADD CONSTRAINT "cash_flows_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cash_flows" ADD CONSTRAINT "cash_flows_architectural_project_id_fkey" FOREIGN KEY ("architectural_project_id") REFERENCES "architectural_projects"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cash_flows" ADD CONSTRAINT "cash_flows_project_contract_id_fkey" FOREIGN KEY ("project_contract_id") REFERENCES "projects"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cash_flows" ADD CONSTRAINT "cash_flows_project_agreement_id_fkey" FOREIGN KEY ("project_agreement_id") REFERENCES "project_agreements"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cash_flows" ADD CONSTRAINT "cash_flows_architectural_project_contract_id_fkey" FOREIGN KEY ("architectural_project_contract_id") REFERENCES "architectural_projects"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cash_flows" ADD CONSTRAINT "cash_flows_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "supply_orders"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cash_flows" ADD CONSTRAINT "cash_flows_work_act_id_fkey" FOREIGN KEY ("work_act_id") REFERENCES "work_acts"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "plan_payments" ADD CONSTRAINT "plan_payments_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "plan_payments" ADD CONSTRAINT "plan_payments_account_id_fkey" FOREIGN KEY ("account_id") REFERENCES "financial_accounts"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "plan_payments" ADD CONSTRAINT "plan_payments_counterparty_id_fkey" FOREIGN KEY ("counterparty_id") REFERENCES "counterparties"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "plan_payments" ADD CONSTRAINT "plan_payments_article_id_fkey" FOREIGN KEY ("article_id") REFERENCES "financial_articles"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "plan_payments" ADD CONSTRAINT "plan_payments_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "plan_payments" ADD CONSTRAINT "plan_payments_architectural_project_id_fkey" FOREIGN KEY ("architectural_project_id") REFERENCES "architectural_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "plan_payments" ADD CONSTRAINT "plan_payments_project_contract_id_fkey" FOREIGN KEY ("project_contract_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "plan_payments" ADD CONSTRAINT "plan_payments_project_agreement_id_fkey" FOREIGN KEY ("project_agreement_id") REFERENCES "project_agreements"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "plan_payments" ADD CONSTRAINT "plan_payments_architectural_project_contract_id_fkey" FOREIGN KEY ("architectural_project_contract_id") REFERENCES "architectural_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "plan_payments" ADD CONSTRAINT "plan_payments_supply_order_id_fkey" FOREIGN KEY ("supply_order_id") REFERENCES "supply_orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "plan_payments" ADD CONSTRAINT "plan_payments_work_act_id_fkey" FOREIGN KEY ("work_act_id") REFERENCES "work_acts"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "financial_accounts" ADD CONSTRAINT "financial_accounts_manager_id_fkey" FOREIGN KEY ("manager_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks_on_entities" ADD CONSTRAINT "tasks_on_entities_task_id_fkey" FOREIGN KEY ("task_id") REFERENCES "tasks"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks_on_entities" ADD CONSTRAINT "tasks_on_entities_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "contacts"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks_on_entities" ADD CONSTRAINT "tasks_on_entities_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks_on_entities" ADD CONSTRAINT "tasks_on_entities_architectural_project_id_fkey" FOREIGN KEY ("architectural_project_id") REFERENCES "architectural_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_cover_id_fkey" FOREIGN KEY ("cover_id") REFERENCES "storage_objects"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "tasks"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "task_labels_on_tasks" ADD CONSTRAINT "task_labels_on_tasks_task_id_fkey" FOREIGN KEY ("task_id") REFERENCES "tasks"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "task_labels_on_tasks" ADD CONSTRAINT "task_labels_on_tasks_label_id_fkey" FOREIGN KEY ("label_id") REFERENCES "task_labels"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "task_life_cycle_status_events" ADD CONSTRAINT "task_life_cycle_status_events_task_id_fkey" FOREIGN KEY ("task_id") REFERENCES "tasks"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "task_members" ADD CONSTRAINT "task_members_task_id_fkey" FOREIGN KEY ("task_id") REFERENCES "tasks"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "task_members" ADD CONSTRAINT "task_members_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "task_checklists" ADD CONSTRAINT "task_checklists_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "task_checklists" ADD CONSTRAINT "task_checklists_task_id_fkey" FOREIGN KEY ("task_id") REFERENCES "tasks"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "task_checklist_items" ADD CONSTRAINT "task_checklist_items_checklist_id_fkey" FOREIGN KEY ("checklist_id") REFERENCES "task_checklists"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "contacts" ADD CONSTRAINT "contacts_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "contact_social_networks" ADD CONSTRAINT "contact_social_networks_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "contacts"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stage_checklist_items" ADD CONSTRAINT "stage_checklist_items_stage_id_fkey" FOREIGN KEY ("stage_id") REFERENCES "stages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "works_on_stages" ADD CONSTRAINT "works_on_stages_stage_id_fkey" FOREIGN KEY ("stage_id") REFERENCES "stages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "works_on_stages" ADD CONSTRAINT "works_on_stages_work_id_fkey" FOREIGN KEY ("work_id") REFERENCES "works"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "works" ADD CONSTRAINT "works_unit_measure_id_fkey" FOREIGN KEY ("unit_measure_id") REFERENCES "unit_measures"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "work_checklist_items" ADD CONSTRAINT "work_checklist_items_work_id_fkey" FOREIGN KEY ("work_id") REFERENCES "works"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "subcontractors_on_works" ADD CONSTRAINT "subcontractors_on_works_work_id_fkey" FOREIGN KEY ("work_id") REFERENCES "works"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "subcontractors_on_works" ADD CONSTRAINT "subcontractors_on_works_subcontractor_id_fkey" FOREIGN KEY ("subcontractor_id") REFERENCES "counterparties"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "resources_on_works" ADD CONSTRAINT "resources_on_works_work_id_fkey" FOREIGN KEY ("work_id") REFERENCES "works"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "resources_on_works" ADD CONSTRAINT "resources_on_works_resource_id_fkey" FOREIGN KEY ("resource_id") REFERENCES "resources"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "resources" ADD CONSTRAINT "resources_unit_measure_id_fkey" FOREIGN KEY ("unit_measure_id") REFERENCES "unit_measures"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "suppliers_on_resources" ADD CONSTRAINT "suppliers_on_resources_resource_id_fkey" FOREIGN KEY ("resource_id") REFERENCES "resources"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "suppliers_on_resources" ADD CONSTRAINT "suppliers_on_resources_supplier_id_fkey" FOREIGN KEY ("supplier_id") REFERENCES "counterparties"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "contacts_on_counterparties" ADD CONSTRAINT "contacts_on_counterparties_counterparty_id_fkey" FOREIGN KEY ("counterparty_id") REFERENCES "counterparties"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "contacts_on_counterparties" ADD CONSTRAINT "contacts_on_counterparties_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "contacts"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_trails" ADD CONSTRAINT "audit_trails_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_trails" ADD CONSTRAINT "audit_trails_task_id_fkey" FOREIGN KEY ("task_id") REFERENCES "tasks"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_trails" ADD CONSTRAINT "audit_trails_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "contacts"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_trails" ADD CONSTRAINT "audit_trails_architectural_project_id_fkey" FOREIGN KEY ("architectural_project_id") REFERENCES "architectural_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_trails" ADD CONSTRAINT "audit_trails_performer_id_fkey" FOREIGN KEY ("performer_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "configuration_document_templates" ADD CONSTRAINT "configuration_document_templates_file_id_fkey" FOREIGN KEY ("file_id") REFERENCES "files"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
