import { useState } from 'react'
import { api } from '../../lib/api'
import { useApi } from '../../lib/useApi'
import { candidateProfile as mockProfile } from '../../data/mock'

export default function CandidateProfile() {
  // GET ENDPOINTS.candidateProfile -> { name, badge, headline, location, email, github, linkedin, about,
  //                                      completion, updated, education:{school,degree,period},
  //                                      experience:[{id,role,company,period,summary}], skills:[{name}] }
  const { data: profile, setData: setProfile } = useApi('candidateProfile', mockProfile)

  const [editing, setEditing] = useState(false)
  const [newSkill, setNewSkill] = useState('')

  // "Edit Profile" <-> "Save Changes". Saving PUTs the whole profile to ENDPOINTS.updateCandidateProfile.
  const toggleEdit = async () => {
    if (editing) {
      try { await api.send('updateCandidateProfile', { method: 'PUT', body: profile }) } catch (e) { console.error(e) }
    }
    setEditing((v) => !v)
  }

  // POSTs { name } to ENDPOINTS.addSkill and appends the chip locally
  const addSkill = async () => {
    const name = newSkill.trim()
    if (!name) return
    setProfile((p) => ({ ...p, skills: [...p.skills, { name }] }))
    setNewSkill('')
    try { await api.send('addSkill', { method: 'POST', body: { name } }) } catch (e) { console.error(e) }
  }

  return (
    <>
      <div className="w-full px-margin py-space-xl">
        <div className="flex flex-col w-full">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg mb-space-xl">
            <div className="flex flex-col gap-space-xs">
              <div className="flex items-center gap-space-sm">
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary">01 / Candidate Dossier</span>
                <span className="text-on-surface-variant font-label-sm text-label-sm">•</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">{profile.updated}</span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface">My Profile</h1>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-md">
              <div className="flex flex-col gap-space-sm bg-surface-container px-space-lg py-space-md rounded-xl shadow-sm min-w-[240px]">
                <div className="flex items-center justify-between gap-space-md">
                  <span className="font-label-md text-label-md text-on-surface-variant">Profile Completion</span>
                  <span className="font-label-md text-label-md text-primary">{profile.completion}% Complete</span>
                </div>
                <div className="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                  <div className="h-full bg-primary-container rounded-full transition-all duration-700" style={{ width: `${profile.completion}%` }}></div>
                </div>
              </div>
              <button className="flex items-center justify-center gap-space-sm px-space-lg py-space-md rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary transition-colors font-label-md text-label-md shadow-sm cursor-pointer" type="button" onClick={toggleEdit}>
                <span className="material-symbols-outlined text-[18px]">edit</span>
                <span>
                  {editing ? 'Save Changes' : 'Edit Profile'}
                </span>
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
            <div className="lg:col-span-8 flex flex-col gap-space-lg">
              <section className="bg-surface-container rounded-xl p-space-lg shadow-sm flex flex-col gap-space-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-sm">
                    <span className="font-label-sm text-label-sm text-primary">01</span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">Personal Information & Contact</h2>
                  </div>
                  <button className="section-edit-btn flex items-center gap-space-xs px-space-sm py-space-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors font-label-md text-label-md cursor-pointer" type="button">
                    <span className="material-symbols-outlined text-[16px]">edit</span>
                    <span>Edit</span>
                  </button>
                </div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-space-lg">
                  <div className="relative shrink-0">
                    <img className="w-24 h-24 rounded-full object-cover shadow-md" data-alt="Editorial studio portrait of Alex Rivera, a confident senior software engineer in his early thirties wearing a minimalist dark charcoal crewneck sweater, soft directional key lighting against a deep matte obsidian background, subtle violet rim light, sharp focus, modern tech executive aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC76AkxNNIMHI2-lFNgpCe9kCLFzMLurk1Lp1DMfkAH5Mk4IVJM5kE48sQ_Yt3MWTDW8QmpmWohbhIlPdGliyzeSH3LLnJJKCXokcemAMJ8I1fOCSfshRATkVyI5qITS5djy-d-T_pDQ4KHhZ74u0VPlSQKwaDg62STxT2ZOjSysSWNJR0mR5U348ygIg-dQX_s5JAYKvs984W-eRHeNL2RPiXFES-HrqgsZNom1tVB" />
                    {" "}
                    <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-primary-container shadow-sm"></span>
                  </div>
                  <div className="flex flex-col gap-space-xs min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-space-sm">
                      <h3 className="font-headline-md text-headline-md text-on-surface">{profile.name}</h3>
                      <span className="px-space-sm py-0.5 rounded-full bg-primary-container/15 text-primary font-label-sm text-label-sm">{profile.badge}</span>
                    </div>
                    <p className="font-body-lg text-body-lg text-on-surface-variant">{profile.headline}</p>
                    <div className="flex flex-wrap items-center gap-x-space-lg gap-y-space-xs mt-space-xs">
                      <span className="flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
                        <span className="material-symbols-outlined text-[16px] text-primary">location_on</span>
                        {profile.location}
                      </span>
                      <a className="flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href={`mailto:${profile.email}`}>
                        <span className="material-symbols-outlined text-[16px] text-primary">mail</span>
                        {profile.email}
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-space-sm pt-space-sm">
                  <a className="flex items-center gap-space-sm px-space-md py-space-xs rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-bright transition-colors font-label-md text-label-md" href="#" onClick={(e) => e.preventDefault()}>
                    <span className="material-symbols-outlined text-[16px] text-primary">code</span>
                    <span>{profile.github}</span>
                    <span className="material-symbols-outlined text-[14px] text-on-surface-variant">north_east</span>
                  </a>
                  <a className="flex items-center gap-space-sm px-space-md py-space-xs rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-bright transition-colors font-label-md text-label-md" href="#" onClick={(e) => e.preventDefault()}>
                    <span className="material-symbols-outlined text-[16px] text-primary">work</span>
                    <span>{profile.linkedin}</span>
                    <span className="material-symbols-outlined text-[14px] text-on-surface-variant">north_east</span>
                  </a>
                </div>
              </section>
              <section className="bg-surface-container rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-sm">
                    <span className="font-label-sm text-label-sm text-primary">02</span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">About Me</h2>
                  </div>
                  <button className="section-edit-btn flex items-center gap-space-xs px-space-sm py-space-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors font-label-md text-label-md cursor-pointer" type="button">
                    <span className="material-symbols-outlined text-[16px]">edit</span>
                    <span>Edit</span>
                  </button>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  {profile.about}
                </p>
              </section>
              <section className="bg-surface-container rounded-xl p-space-lg shadow-sm flex flex-col gap-space-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-sm">
                    <span className="font-label-sm text-label-sm text-primary">03</span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">Work Experience</h2>
                  </div>
                  <button className="section-edit-btn flex items-center gap-space-xs px-space-sm py-space-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors font-label-md text-label-md cursor-pointer" type="button">
                    <span className="material-symbols-outlined text-[16px]">add</span>
                    <span>Add Role</span>
                  </button>
                </div>
                <div className="flex flex-col gap-space-md">
                  {profile.experience.map((item, i) => (
                      <div key={item.id} className="p-space-md rounded-xl bg-surface-container-low hover:bg-surface-container-high transition-colors flex flex-col gap-space-xs">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs">
                          <div className="flex items-center gap-space-sm">
                            <span className="font-title-md text-title-md text-on-surface">{item.role}</span>
                            <span className="text-on-surface-variant font-body-sm text-body-sm">•</span>
                            <span className="font-body-md text-body-md text-primary">{item.company}</span>
                          </div>
                          <span className="font-label-sm text-label-sm text-on-surface-variant">{item.period}</span>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">{item.summary}</p>
                      </div>
                  ))}
                </div>
              </section>
              <section className="bg-surface-container rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-sm">
                    <span className="font-label-sm text-label-sm text-primary">04</span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">Education</h2>
                  </div>
                  <button className="section-edit-btn flex items-center gap-space-xs px-space-sm py-space-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors font-label-md text-label-md cursor-pointer" type="button">
                    <span className="material-symbols-outlined text-[16px]">edit</span>
                    <span>Edit</span>
                  </button>
                </div>
                <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
                  <div className="flex items-center gap-space-md">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-primary text-[20px]">school</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-title-md text-title-md text-on-surface">{profile.education.school}</span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">{profile.education.degree}</span>
                    </div>
                  </div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">{profile.education.period}</span>
                </div>
              </section>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-space-lg">
              <section className="bg-surface-container rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-sm">
                    <span className="font-label-sm text-label-sm text-primary">05</span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">Skills</h2>
                  </div>
                  <button className="section-edit-btn flex items-center gap-space-xs px-space-sm py-space-xs rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors font-label-md text-label-md cursor-pointer" type="button">
                    <span className="material-symbols-outlined text-[16px]">edit</span>
                    <span>Edit</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-space-sm" id="skills-container">
                  {profile.skills.map((item, i) => (
                      <span key={item.name} className="px-space-md py-space-xs rounded-full bg-surface-container-high text-on-surface font-label-md text-label-md">{item.name}</span>
                  ))}
                </div>
                <div className="flex items-center gap-space-sm pt-space-xs">
                  <input className="flex-1 min-w-0 px-space-md py-space-xs rounded-lg bg-surface-container-low text-on-surface placeholder:text-on-surface-variant font-body-sm text-body-sm focus:outline-none" placeholder="Add a skill..." type="text" value={newSkill} onChange={(e) => setNewSkill(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSkill() } }} />
                  <button className="px-space-md py-space-xs rounded-lg bg-surface-container-high text-on-surface hover:bg-primary-container hover:text-on-primary-container transition-colors font-label-md text-label-md cursor-pointer" type="button" onClick={addSkill}>Add</button>
                </div>
              </section>
              <section className="bg-surface-container-low rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
                <div className="flex items-center gap-space-sm">
                  <span className="material-symbols-outlined text-primary-container text-[18px]">auto_awesome</span>
                  <h2 className="font-title-md text-title-md text-on-surface">AI Profile Strength</h2>
                </div>
                <div className="flex items-center gap-space-md">
                  <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                    <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                      <circle className="text-surface-container-high" cx="32" cy="32" fill="none" r="26" stroke="currentColor" strokeWidth="5" />
                      <circle className="text-primary-container" cx="32" cy="32" fill="none" r="26" stroke="currentColor" strokeDasharray="163.36" strokeDashoffset="24.5" strokeLinecap="round" strokeWidth="5" />
                    </svg>
                    <span className="absolute font-label-md text-label-md text-on-surface">
                      {profile.completion}%
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Your Rust & distributed systems dossier ranks in the{" "}
                    <span className="text-primary">top 6%</span>
                    {" "}for Staff-level infrastructure roles.
                  </p>
                </div>
              </section>
              <section className="bg-surface-container rounded-xl overflow-hidden shadow-sm flex flex-col">
                <div className="w-full h-40 bg-cover bg-center" data-location="San Francisco, CA" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCon5G2LIxe-BmjVaxcc7fQdnXw605w2Wx7HgKjyYqJfR7qwa63VbthHd8vkJXEgk0vF6uctVDlzHe1b5laqxQpQbfssOySPFVQHUFpjPH_Y_xldw7q6dm9c6UiAG54F57N9SqJnFEGbVvYjeTIhmvbG34UFWkZx4SW_axa362naoPVq2qalycClex9Tg9cgA-O7hNhK3x9f2ejJIXMZKmHCW8Jl15Cd9xFL1DTxG-D')" }}></div>
                <div className="p-space-md flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">Preferred Hub</span>
                    <span className="font-body-md text-body-md text-on-surface">{profile.location}</span>
                  </div>
                  <span className="px-space-sm py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">Hybrid / Remote</span>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
