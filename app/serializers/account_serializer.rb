class AccountSerializer < ActiveModel::Serializer
  attributes :name
  attributes :description
  attributes :created_at
  attributes :updated_at
  
  has_many :transactions

  def created_at
    object.created_at.to_date
  end

  def updated_at
    object.updated_at.to_date
  end
end
