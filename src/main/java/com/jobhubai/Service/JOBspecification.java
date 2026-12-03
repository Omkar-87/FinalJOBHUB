package com.jobhubai.Service;

import com.jobhubai.entity.Job;
import com.jobhubai.enums.JobType;
import com.jobhubai.enums.workMode;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import jakarta.persistence.criteria.JoinType;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class JOBspecification {
    public Specification<Job> keyword(String value) {
        String[] terms = value.trim().split("\\s+");
        return (root, query, cb) -> {
            var company = root.join("company", JoinType.LEFT);
            query.distinct(true);
            var matchingTerms = new java.util.ArrayList<jakarta.persistence.criteria.Predicate>();
            for (String term : terms) {
                String pattern = contains(term);
                matchingTerms.add(cb.or(
                        cb.like(cb.lower(root.get("title")), pattern),
                        cb.like(cb.lower(root.get("description")), pattern),
                        cb.like(cb.lower(root.get("location")), pattern),
                        cb.like(cb.lower(company.get("name")), pattern)
                ));
            }
            return cb.or(matchingTerms.toArray(new jakarta.persistence.criteria.Predicate[0]));
        };
    }

    public Specification<Job> title(String value) {
        String pattern = contains(value);
        return (root, query, cb) -> cb.like(cb.lower(root.get("title")), pattern);
    }

    public Specification<Job> location(String value) {
        String pattern = contains(value);
        return (root, query, cb) -> cb.like(cb.lower(root.get("location")), pattern);
    }

    public Specification<Job> company(String value) {
        String pattern = contains(value);
        return (root, query, cb) ->
                cb.like(cb.lower(root.join("company", JoinType.LEFT).get("name")), pattern);
    }

    public Specification<Job> jobTypes(List<JobType> types) {
        return (root, query, cb) -> root.get("jobType").in(types);
    }

    public Specification<Job> workMode(workMode value) {
        return (root, query, cb) -> cb.equal(root.get("workMode"), value);
    }

    public Specification<Job> experience(Integer value) {
        return (root, query, cb) -> cb.equal(root.get("experienceRequired"), value);
    }

    public Specification<Job> salaryAtLeast(Long value) {
        return (root, query, cb) -> cb.greaterThanOrEqualTo(root.get("salaryMax"), value);
    }

    public Specification<Job> salaryAtMost(Long value) {
        return (root, query, cb) -> cb.or(
                cb.lessThanOrEqualTo(root.get("salaryMin"), value),
                cb.and(
                        cb.isNull(root.get("salaryMin")),
                        cb.lessThanOrEqualTo(root.get("salaryMax"), value)
                )
        );
    }

    public Specification<Job> skill(String value) {
        String pattern = contains(value);

        return (root, query, cb) -> {
            var skills = root.join("skills", JoinType.LEFT);
            var required = root.join("requiredSkills", JoinType.LEFT);
            var preferred = root.join("preferredSkills", JoinType.LEFT);

            query.distinct(true);

            return cb.or(
                    cb.like(cb.lower(skills.as(String.class)), pattern),
                    cb.like(cb.lower(required.as(String.class)), pattern),
                    cb.like(cb.lower(preferred.as(String.class)), pattern)
            );
        };
    }

    public Specification<Job> postedWithinHours(Integer hours) {
        LocalDateTime since = LocalDateTime.now().minusHours(hours);
        return (root, query, cb) -> cb.greaterThanOrEqualTo(root.get("createdAt"), since);
    }

    private String contains(String value) {
        return "%" + value.trim().toLowerCase() + "%";
    }
}
