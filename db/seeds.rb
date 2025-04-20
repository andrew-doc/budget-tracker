# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end


# Clear out tables
Transaction.destroy_all
Account.destroy_all

# Genereate 3 accounts
["Debit", "Savings", "Current"].each do |acc_name|

  Account.create(
    name: "#{acc_name} Account",
    description: "This is a #{acc_name} Account"
  )

end


# Make 5 transactions per account
15.times do |i|

  names = ["Groceries", "Rent", "Utilities", "Entertainment", "Dining Out"]

  account = Account.left_outer_joins(:transactions).group(:account_id).group(:id).having('COUNT(transactions.id) < 5').first
  amount = rand(10.0..1000.0).round(2)
  type = [true, false].sample ? "income" : "expense"

  Transaction.create(
    account_id: account.id,
    amount: amount,
    name: names.sample,
    transaction_type: type,
    date: Faker::Date.between(from: "2023-01-01", to: "2024-12-31")
  )

end
  
