json.extract! transaction, :id, :account_id, :amount, :description, :transaction_type, :date, :created_at, :updated_at
json.url transaction_url(transaction, format: :json)
