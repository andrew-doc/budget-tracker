class TransactionSerializer < ActiveModel::Serializer
  attributes :amount
  attributes :name
  attributes :transaction_type
  attributes :date
  attributes :created_at
  attributes :updated_at

  def created_at
    object.created_at.to_date
  end

  def updated_at
    object.updated_at.to_date
  end

  def amount
    object.amount.to_f
  end
  
end
