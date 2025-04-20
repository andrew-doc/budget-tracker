class Account < ApplicationRecord
  validates :name, presence: true
  has_many :transactions

  scope :search_by_name, ->(name) {
    where("name ILIKE ?", "%#{name}%") if name.present?
  }

end
