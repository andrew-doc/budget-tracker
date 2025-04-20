class RenameDescriptionToNameInTransactions < ActiveRecord::Migration[8.0]
  def change
    rename_column :transactions, :description, :name
  end
end
