using LevelUp.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace LevelUp.Infrastructure.Persistence.Configurations;

public class GraduateConfiguration : IEntityTypeConfiguration<Graduate>
{
    public void Configure(EntityTypeBuilder<Graduate> builder)
    {
        builder.ToTable("Graduates");

        builder.HasKey(g => g.GraduateId);

        // The application assigns the Guid, so the EF providers and the JSON file provider behave the same.
        builder.Property(g => g.GraduateId).ValueGeneratedNever();

        // TODO: Configure the remaining columns (required fields, max lengths, ...).
    }
}
